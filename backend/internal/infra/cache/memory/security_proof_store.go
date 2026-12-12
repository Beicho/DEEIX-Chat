package memory

import (
	"context"
	"encoding/json"
	"strings"
	"time"

	domainsecurity "github.com/DEEIX-AI/DEEIX-Chat/backend/internal/domain/security"
)

type proofKey struct {
	kind      string
	userID    uint
	sessionID string
	id        string
}

func (c *Cache) storeProof(key proofKey, value any, ttl time.Duration) error {
	data, err := json.Marshal(value)
	if err != nil {
		return err
	}
	c.mu.Lock()
	defer c.mu.Unlock()
	now := time.Now()
	c.maybeSweepLocked(now)
	c.proofs[key] = expiringString{value: string(data), expiresAt: now.Add(ttl)}
	return nil
}

func (c *Cache) loadProof(key proofKey, dest any, missing error) error {
	c.mu.Lock()
	entry, ok := c.proofs[key]
	c.mu.Unlock()
	if !ok || !time.Now().Before(entry.expiresAt) {
		return missing
	}
	return json.Unmarshal([]byte(entry.value), dest)
}

func (c *Cache) useProofOnce(key proofKey, ttl time.Duration) (bool, error) {
	c.mu.Lock()
	defer c.mu.Unlock()
	now := time.Now()
	c.maybeSweepLocked(now)
	if entry, ok := c.proofs[key]; ok && now.Before(entry.expiresAt) {
		return false, nil
	}
	c.proofs[key] = expiringString{expiresAt: now.Add(ttl)}
	return true, nil
}

func (c *Cache) StorePoWChallenge(_ context.Context, item domainsecurity.StoredPoWChallenge, ttl time.Duration) error {
	return c.storeProof(proofKey{kind: "challenge", id: strings.TrimSpace(item.Challenge)}, item, ttl)
}

func (c *Cache) GetPoWChallenge(_ context.Context, challenge string) (*domainsecurity.StoredPoWChallenge, error) {
	key := proofKey{kind: "challenge", id: strings.TrimSpace(challenge)}
	var item domainsecurity.StoredPoWChallenge
	if err := c.loadProof(key, &item, domainsecurity.ErrPoWChallengeNotFound); err != nil {
		return nil, err
	}
	return &item, nil
}

func (c *Cache) UsePoWChallenge(_ context.Context, challenge string, ttl time.Duration) (bool, error) {
	return c.useProofOnce(proofKey{kind: "used", id: strings.TrimSpace(challenge)}, ttl)
}

func (c *Cache) UseRequestNonce(_ context.Context, sessionID, nonce string, ttl time.Duration) (bool, error) {
	return c.useProofOnce(proofKey{kind: "nonce", sessionID: strings.TrimSpace(sessionID), id: strings.TrimSpace(nonce)}, ttl)
}

func browserKey(userID uint, sessionID, id string) proofKey {
	return proofKey{kind: "browser", userID: userID, sessionID: strings.TrimSpace(sessionID), id: strings.TrimSpace(id)}
}

func (c *Cache) StoreBrowserKey(_ context.Context, item domainsecurity.BrowserKey, ttl time.Duration) error {
	return c.storeProof(browserKey(item.UserID, item.SessionID, item.KeyID), item, ttl)
}

func (c *Cache) GetBrowserKey(_ context.Context, userID uint, sessionID, keyID string) (*domainsecurity.BrowserKey, error) {
	var item domainsecurity.BrowserKey
	if err := c.loadProof(browserKey(userID, sessionID, keyID), &item, domainsecurity.ErrBrowserKeyNotFound); err != nil {
		return nil, err
	}
	if item.RevokedAt != nil {
		return nil, domainsecurity.ErrBrowserKeyRevoked
	}
	return &item, nil
}
