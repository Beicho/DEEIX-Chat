package memory

import (
	"errors"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	domainsecurity "github.com/DEEIX-AI/DEEIX-Chat/backend/internal/domain/security"
)

func TestProofCacheLifetimeAndAtomicUse(t *testing.T) {
	cache := New()
	ctx := t.Context()
	item := domainsecurity.StoredPoWChallenge{Challenge: "example", UserID: 7}
	if err := cache.StorePoWChallenge(ctx, item, time.Minute); err != nil {
		t.Fatal(err)
	}
	got, err := cache.GetPoWChallenge(ctx, item.Challenge)
	if err != nil || got.UserID != item.UserID {
		t.Fatalf("challenge = %+v, err = %v", got, err)
	}
	var claims atomic.Int32
	var wg sync.WaitGroup
	for range 12 {
		wg.Go(func() {
			ok, err := cache.UsePoWChallenge(ctx, item.Challenge, time.Minute)
			if err != nil {
				t.Error(err)
			}
			if ok {
				claims.Add(1)
			}
		})
	}
	wg.Wait()
	if claims.Load() != 1 {
		t.Fatalf("got %d successful claims", claims.Load())
	}
	if err := cache.StorePoWChallenge(ctx, item, -time.Second); err != nil {
		t.Fatal(err)
	}
	if _, err := cache.GetPoWChallenge(ctx, item.Challenge); !errors.Is(err, domainsecurity.ErrPoWChallengeNotFound) {
		t.Fatalf("expired challenge: %v", err)
	}
}

func TestProofCacheBrowserKeyScope(t *testing.T) {
	cache := New()
	ctx := t.Context()
	item := domainsecurity.BrowserKey{UserID: 7, SessionID: "test", KeyID: "key"}
	if err := cache.StoreBrowserKey(ctx, item, time.Minute); err != nil {
		t.Fatal(err)
	}
	if _, err := cache.GetBrowserKey(ctx, 7, "test", "key"); err != nil {
		t.Fatal(err)
	}
	if _, err := cache.GetBrowserKey(ctx, 8, "test", "key"); !errors.Is(err, domainsecurity.ErrBrowserKeyNotFound) {
		t.Fatalf("unexpected lookup result: %v", err)
	}
	for _, id := range []string{"first", "second"} {
		for _, want := range []bool{true, false} {
			got, err := cache.UseRequestNonce(ctx, id, "example", time.Minute)
			if err != nil || got != want {
				t.Fatalf("use nonce = %v, want %v, err = %v", got, want, err)
			}
		}
	}
}
