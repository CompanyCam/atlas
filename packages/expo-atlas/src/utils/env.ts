export const env = {
  get EXPO_DEBUG() {
    return boolish('EXPO_DEBUG');
  },
  get EXPO_ATLAS_NO_VALIDATION() {
    return boolish('EXPO_ATLAS_NO_VALIDATION');
  },
  get EXPO_ATLAS_STATS_ONLY() {
    return boolish('EXPO_ATLAS_STATS_ONLY');
  },
};

/** Read an environment variable as a boolean, `1` or `true` (case-insensitive) is truthy */
function boolish(name: string) {
  const value = process.env[name];
  return value === '1' || value?.toLowerCase() === 'true';
}
