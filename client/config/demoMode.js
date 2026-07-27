export const shouldUseOfflineMap = (demoMode, googleApiKey) =>
  demoMode === 'true' || !googleApiKey;
