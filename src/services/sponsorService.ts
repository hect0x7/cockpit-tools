import type { SponsorModuleState, SponsorRouteSyncSummary } from '../types/sponsor';

export async function getSponsorModuleState(): Promise<SponsorModuleState> {
  return { sponsorModule: null };
}

export async function forceRefreshSponsorModuleState(): Promise<SponsorModuleState> {
  return { sponsorModule: null };
}

export async function syncSponsorRoutes(): Promise<SponsorRouteSyncSummary> {
  return { updated: 0, removed: 0, total: 0 };
}
