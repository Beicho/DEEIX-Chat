import type { AppLocale } from "@/i18n/config";
import zhAdminAnnouncements from "@/i18n/messages/zh-CN/admin-announcements.json";
import zhAdminBilling from "@/i18n/messages/zh-CN/admin-billing.json";
import zhAdminContentModeration from "@/i18n/messages/zh-CN/admin-content-moderation.json";
import zhAdminConversation from "@/i18n/messages/zh-CN/admin-conversation.json";
import zhAdminFiles from "@/i18n/messages/zh-CN/admin-files.json";
import zhAdminGroups from "@/i18n/messages/zh-CN/admin-groups.json";
import zhAdminInvitations from "@/i18n/messages/zh-CN/admin-invitations.json";
import zhAdminLogin from "@/i18n/messages/zh-CN/admin-login.json";
import zhAdminLogs from "@/i18n/messages/zh-CN/admin-logs.json";
import zhAdminModels from "@/i18n/messages/zh-CN/admin-models.json";
import zhAdminModeration from "@/i18n/messages/zh-CN/admin-moderation.json";
import zhAdminPrompts from "@/i18n/messages/zh-CN/admin-prompts.json";
import zhAdminStatistics from "@/i18n/messages/zh-CN/admin-statistics.json";
import zhAdminTools from "@/i18n/messages/zh-CN/admin-tools.json";
import zhAdminUpstreams from "@/i18n/messages/zh-CN/admin-upstreams.json";
import zhAdminUsers from "@/i18n/messages/zh-CN/admin-users.json";
import zhAdmin from "@/i18n/messages/zh-CN/admin.json";
import zhAnnouncements from "@/i18n/messages/zh-CN/announcements.json";
import zhArena from "@/i18n/messages/zh-CN/arena.json";
import zhBookmarks from "@/i18n/messages/zh-CN/bookmarks.json";
import zhChat from "@/i18n/messages/zh-CN/chat.json";
import zhCheckin from "@/i18n/messages/zh-CN/checkin.json";
import zhCollaboration from "@/i18n/messages/zh-CN/collaboration.json";
import zhCommon from "@/i18n/messages/zh-CN/common.json";
import zhConversation from "@/i18n/messages/zh-CN/conversation.json";
import zhErrors from "@/i18n/messages/zh-CN/errors.json";
import zhFiles from "@/i18n/messages/zh-CN/files.json";
import zhGuide from "@/i18n/messages/zh-CN/guide.json";
import zhKnowledgeBases from "@/i18n/messages/zh-CN/knowledge-bases.json";
import zhLanding from "@/i18n/messages/zh-CN/landing.json";
import zhLogin from "@/i18n/messages/zh-CN/login.json";
import zhNotifications from "@/i18n/messages/zh-CN/notifications.json";
import zhPrompts from "@/i18n/messages/zh-CN/prompts.json";
import zhRecent from "@/i18n/messages/zh-CN/recent.json";
import zhSettings from "@/i18n/messages/zh-CN/settings.json";
import zhShare from "@/i18n/messages/zh-CN/share.json";
import zhStatus from "@/i18n/messages/zh-CN/status.json";
import { replaceDefaultBrandTitle } from "@/shared/config/branding";

const CHINESE_MESSAGES = {
  common: zhCommon,
  collaboration: zhCollaboration,
  conversation: zhConversation,
  errors: zhErrors,
  login: zhLogin,
  prompts: zhPrompts,
  guide: zhGuide,
  landing: zhLanding,
  chat: zhChat,
  announcements: zhAnnouncements,
  arena: zhArena,
  bookmarks: zhBookmarks,
  checkin: zhCheckin,
  notifications: zhNotifications,
  recent: zhRecent,
  share: zhShare,
  files: zhFiles,
  knowledgeBases: zhKnowledgeBases,
  settings: zhSettings,
  status: zhStatus,
  admin: zhAdmin,
  adminAnnouncements: zhAdminAnnouncements,
  adminBilling: zhAdminBilling,
  adminConversation: zhAdminConversation,
  adminFiles: zhAdminFiles,
  adminGroups: zhAdminGroups,
  adminInvitations: zhAdminInvitations,
  adminLogin: zhAdminLogin,
  adminLogs: zhAdminLogs,
  adminModels: zhAdminModels,
  adminModeration: zhAdminModeration,
  adminPrompts: zhAdminPrompts,
  adminStatistics: zhAdminStatistics,
  adminTools: zhAdminTools,
  adminUpstreams: zhAdminUpstreams,
  adminUsers: zhAdminUsers,
  adminContentModeration: zhAdminContentModeration,
};

export type AppMessages = typeof CHINESE_MESSAGES;

export function applyBrandingToMessages(messages: AppMessages, brandTitle: string): AppMessages {
  return {
    ...messages,
    guide: {
      ...messages.guide,
      userWelcomeTitle: replaceDefaultBrandTitle(messages.guide.userWelcomeTitle, brandTitle),
    },
    recent: {
      ...messages.recent,
      allConversationsDescription: replaceDefaultBrandTitle(messages.recent.allConversationsDescription, brandTitle),
    },
    login: {
      ...messages.login,
      title: replaceDefaultBrandTitle(messages.login.title, brandTitle),
    },
    share: {
      ...messages.share,
      signInToContinue: replaceDefaultBrandTitle(messages.share.signInToContinue, brandTitle),
    },
    chat: {
      ...messages.chat,
      placeholder: replaceDefaultBrandTitle(messages.chat.placeholder, brandTitle),
    },
    settings: {
      ...messages.settings,
      accountPage: {
        ...messages.settings.accountPage,
        securityDialog: {
          ...messages.settings.accountPage.securityDialog,
          email: {
            ...messages.settings.accountPage.securityDialog.email,
            description: {
              ...messages.settings.accountPage.securityDialog.email.description,
              change: replaceDefaultBrandTitle(
                messages.settings.accountPage.securityDialog.email.description.change,
                brandTitle,
              ),
            },
          },
        },
      },
    },
  };
}

export const DEFAULT_MESSAGES: AppMessages = CHINESE_MESSAGES;

export async function loadLocaleMessages(locale: AppLocale): Promise<AppMessages> {
  if (locale === "zh-CN") {
    return DEFAULT_MESSAGES;
  }

  const [
    common,
    collaboration,
    conversation,
    errors,
    login,
    prompts,
    guide,
    landing,
    chat,
    announcements,
    arena,
    bookmarks,
    checkin,
    notifications,
    recent,
    share,
    files,
    knowledgeBases,
    settings,
    status,
    admin,
    adminAnnouncements,
    adminBilling,
    adminConversation,
    adminFiles,
    adminGroups,
    adminInvitations,
    adminLogin,
    adminLogs,
    adminModels,
    adminModeration,
    adminPrompts,
    adminStatistics,
    adminTools,
    adminUpstreams,
    adminUsers,
    adminContentModeration,
  ] = await Promise.all([
    import("@/i18n/messages/en-US/common.json"),
    import("@/i18n/messages/en-US/collaboration.json"),
    import("@/i18n/messages/en-US/conversation.json"),
    import("@/i18n/messages/en-US/errors.json"),
    import("@/i18n/messages/en-US/login.json"),
    import("@/i18n/messages/en-US/prompts.json"),
    import("@/i18n/messages/en-US/guide.json"),
    import("@/i18n/messages/en-US/landing.json"),
    import("@/i18n/messages/en-US/chat.json"),
    import("@/i18n/messages/en-US/announcements.json"),
    import("@/i18n/messages/en-US/arena.json"),
    import("@/i18n/messages/en-US/bookmarks.json"),
    import("@/i18n/messages/en-US/checkin.json"),
    import("@/i18n/messages/en-US/notifications.json"),
    import("@/i18n/messages/en-US/recent.json"),
    import("@/i18n/messages/en-US/share.json"),
    import("@/i18n/messages/en-US/files.json"),
    import("@/i18n/messages/en-US/knowledge-bases.json"),
    import("@/i18n/messages/en-US/settings.json"),
    import("@/i18n/messages/en-US/status.json"),
    import("@/i18n/messages/en-US/admin.json"),
    import("@/i18n/messages/en-US/admin-announcements.json"),
    import("@/i18n/messages/en-US/admin-billing.json"),
    import("@/i18n/messages/en-US/admin-conversation.json"),
    import("@/i18n/messages/en-US/admin-files.json"),
    import("@/i18n/messages/en-US/admin-groups.json"),
    import("@/i18n/messages/en-US/admin-invitations.json"),
    import("@/i18n/messages/en-US/admin-login.json"),
    import("@/i18n/messages/en-US/admin-logs.json"),
    import("@/i18n/messages/en-US/admin-models.json"),
    import("@/i18n/messages/en-US/admin-moderation.json"),
    import("@/i18n/messages/en-US/admin-prompts.json"),
    import("@/i18n/messages/en-US/admin-statistics.json"),
    import("@/i18n/messages/en-US/admin-tools.json"),
    import("@/i18n/messages/en-US/admin-upstreams.json"),
    import("@/i18n/messages/en-US/admin-users.json"),
    import("@/i18n/messages/en-US/admin-content-moderation.json"),
  ]);

  return {
    common: common.default,
    collaboration: collaboration.default,
    conversation: conversation.default,
    errors: errors.default,
    login: login.default,
    prompts: prompts.default,
    guide: guide.default,
    landing: landing.default,
    chat: chat.default,
    announcements: announcements.default,
    arena: arena.default,
    bookmarks: bookmarks.default,
    checkin: checkin.default,
    notifications: notifications.default,
    recent: recent.default,
    share: share.default,
    files: files.default,
    knowledgeBases: knowledgeBases.default,
    settings: settings.default,
    status: status.default,
    admin: admin.default,
    adminAnnouncements: adminAnnouncements.default,
    adminBilling: adminBilling.default,
    adminConversation: adminConversation.default,
    adminFiles: adminFiles.default,
    adminGroups: adminGroups.default,
    adminInvitations: adminInvitations.default,
    adminLogin: adminLogin.default,
    adminLogs: adminLogs.default,
    adminModels: adminModels.default,
    adminModeration: adminModeration.default,
    adminPrompts: adminPrompts.default,
    adminStatistics: adminStatistics.default,
    adminTools: adminTools.default,
    adminUpstreams: adminUpstreams.default,
    adminUsers: adminUsers.default,
    adminContentModeration: adminContentModeration.default,
  };
}
