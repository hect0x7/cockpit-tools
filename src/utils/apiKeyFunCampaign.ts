import type { AnnouncementState } from '../types/announcement';

export const APIKEY_FUN_CAMPAIGN = {
  id: '',
  startsAt: '',
  expiresAt: '',
  url: '',
} as const;

export function isApiKeyFunCampaignActive(_now = Date.now()): boolean {
  return false;
}

export function getApiKeyFunCampaignRefreshDelay(_now = Date.now()): number {
  return Infinity;
}

export function filterApiKeyFunCampaignAnnouncement(state: AnnouncementState, _active: boolean): AnnouncementState {
  return state;
}
