"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { CircleArrowUp } from "lucide-react";

import packageMeta from "@/package.json";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useRouter } from "next/navigation";
import { ADMIN_SECTIONS, type AdminSection } from "@/features/admin/model/admin-sections";
import { AdminUpdateTooltipContent } from "@/features/admin/components/admin-update-tooltip-content";
import {
  getCachedLatestReleaseSnapshot,
  getServerLatestReleaseSnapshot,
  resolveAvailableRelease,
  subscribeLatestReleaseChange,
} from "@/features/admin/model/update-check";
import { cn } from "@/lib/utils";

const ADMIN_SECTION_LABEL_KEYS: Record<AdminSection, string> = {
  dashboard: "sections.dashboard",
  statistics: "sections.statistics",
  accounts: "sections.accounts",
  security: "sections.security",
  invitations: "sections.invitations",
  groups: "sections.groups",
  upstreams: "sections.upstreams",
  models: "sections.models",
  "tool-settings": "sections.toolSettings",
  billing: "sections.billing",
  checkin: "sections.checkin",
  alerting: "sections.alerting",
  arena: "sections.arena",
  announcements: "sections.announcements",
  moderation: "sections.moderation",
  "content-moderation": "sections.contentModeration",
  branding: "sections.branding",
  logs: "sections.logs",
  "login-settings": "sections.loginSettings",
  "conversation-settings": "sections.conversationSettings",
  "chat-files": "sections.chatFiles",
  "knowledge-bases": "sections.knowledgeBases",
  about: "sections.about",
};

function resolveActiveSectionFromPath(pathname: string, basePath: string): AdminSection {
  const normalizedBasePath = basePath.replace(/\/$/, "");
  const section = ADMIN_SECTIONS.find((item) => {
    const href = `${normalizedBasePath}${item.href}`;
    return pathname === href || pathname.startsWith(`${href}/`);
  });

  return section?.id ?? "dashboard";
}

export function AdminSidebar({
  basePath,
}: {
  basePath: string;
}) {
  const t = useTranslations("adminUsers");
  const tAbout = useTranslations("adminUsers.aboutPage");
  const pathname = usePathname();
  const router = useRouter();
  const activeSection = resolveActiveSectionFromPath(pathname, basePath);
  const activeLinkRef = React.useRef<HTMLAnchorElement | null>(null);
  const cachedLatestRelease = React.useSyncExternalStore(
    subscribeLatestReleaseChange,
    getCachedLatestReleaseSnapshot,
    getServerLatestReleaseSnapshot,
  );
  const updateRelease = resolveAvailableRelease(packageMeta.version, cachedLatestRelease);
  const sectionLabel = React.useCallback(
    (id: AdminSection, fallback: string) => {
      return t(ADMIN_SECTION_LABEL_KEYS[id]) || fallback;
    },
    [t],
  );

  React.useEffect(() => {
    const link = activeLinkRef.current;
    const nav = link?.parentElement;
    if (!link || !nav) return;
    const top = link.offsetTop - nav.offsetTop;
    if (top < nav.scrollTop) nav.scrollTop = top;
    if (top + link.offsetHeight > nav.scrollTop + nav.clientHeight) {
      nav.scrollTop = top + link.offsetHeight - nav.clientHeight;
    }
  }, [activeSection]);

  return (
    <aside className="w-full shrink-0 xl:w-52">
      <div className="space-y-3 xl:sticky xl:top-6 xl:space-y-5">
        <div className="flex h-9 items-center px-1 xl:h-10">
          <h1 className="text-xl font-semibold tracking-normal xl:text-2xl">{t("adminTitle")}</h1>
        </div>

        <div className="xl:hidden">
          <Select value={activeSection} onValueChange={(id) => {
            const section = ADMIN_SECTIONS.find((item) => item.id === id);
            if (section) router.push(`${basePath}${section.href}`);
          }}>
            <SelectTrigger className="h-11 w-full" aria-label={t("adminTitle")}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="max-h-[65dvh]">
              {ADMIN_SECTIONS.map((item) => (
                <SelectItem key={item.id} value={item.id} className="min-h-10">
                  {sectionLabel(item.id, item.label)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <nav
          aria-label={t("adminTitle")}
          className="relative hidden max-h-[calc(100dvh-12rem)] gap-1 overflow-y-auto overscroll-contain pr-1 xl:grid"
        >
          {ADMIN_SECTIONS.map((item) => {
            const active = item.id === activeSection;

            return (
              <Link
                key={item.id}
                ref={active ? activeLinkRef : undefined}
                href={`${basePath}${item.href}`}
                prefetch={false}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex min-h-10 shrink-0 items-center justify-between gap-2 whitespace-nowrap rounded-md px-3 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring xl:w-full",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
              >
                <span className="truncate">{sectionLabel(item.id, item.label)}</span>
                {item.id === "about" && updateRelease ? (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="ml-auto inline-flex size-4 shrink-0 items-center justify-center text-primary">
                        <CircleArrowUp className="size-3.5" aria-label={tAbout("updateAvailableIndicator")} />
                      </span>
                    </TooltipTrigger>
                    <TooltipContent>
                      <AdminUpdateTooltipContent updateRelease={updateRelease} />
                    </TooltipContent>
                  </Tooltip>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
