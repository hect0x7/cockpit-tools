import type { TopRightAdState } from '../types/topRightAd';

export async function getTopRightAdState(): Promise<TopRightAdState> {
  return { ad: null, ads: [] };
}

export async function forceRefreshTopRightAdState(): Promise<TopRightAdState> {
  return { ad: null, ads: [] };
}
