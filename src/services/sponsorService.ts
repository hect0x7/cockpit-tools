import type { SponsorModuleState, SponsorRouteSyncSummary } from '../types/sponsor';

export async function getSponsorModuleState(): Promise<SponsorModuleState> {
  return { sponsorModule: null };
}

export async function forceRefreshSponsorModuleState(): Promise<SponsorModuleState> {
  return { sponsorModule: null };
}

export async function syncSponsorRoutes(): Promise<SponsorRouteSyncSummary> {
  return {
    changed: false,
    codexProviders: 0,
    codexAccounts: 0,
    claudeAccounts: 0,
  };
}
