import { describe, expect, it } from 'vitest';
import { shouldUseOfflineMap } from '../config/demoMode';

describe('offline map mode', () => {
  it('disables external maps when demo mode is active', () => {
    expect(shouldUseOfflineMap('true', 'configured-key')).toBe(true);
  });

  it('disables external maps when no Google API key is configured', () => {
    expect(shouldUseOfflineMap('false', '')).toBe(true);
  });

  it('keeps Google Maps available for configured deployments', () => {
    expect(shouldUseOfflineMap('false', 'configured-key')).toBe(false);
  });
});
