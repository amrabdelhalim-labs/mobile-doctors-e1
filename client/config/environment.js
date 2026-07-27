import { API_URL, DEMO_MODE, GOOGLE_API_KEY } from '@env';
import { shouldUseOfflineMap } from './demoMode';

export const apiUrl = API_URL || '/';
export const offlineMapMode = shouldUseOfflineMap(DEMO_MODE, GOOGLE_API_KEY);
