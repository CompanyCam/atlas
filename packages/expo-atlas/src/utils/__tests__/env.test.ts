import { afterEach, describe, expect, it } from 'bun:test';

import { env } from '../env';

describe('env', () => {
  const original = process.env.EXPO_ATLAS_STATS_ONLY;

  afterEach(() => {
    if (original === undefined) {
      delete process.env.EXPO_ATLAS_STATS_ONLY;
    } else {
      process.env.EXPO_ATLAS_STATS_ONLY = original;
    }
  });

  it('reads unset variables as false', () => {
    delete process.env.EXPO_ATLAS_STATS_ONLY;
    expect(env.EXPO_ATLAS_STATS_ONLY).toBe(false);
  });

  it.each(['1', 'true', 'TRUE', 'True'])('reads %p as true', (value) => {
    process.env.EXPO_ATLAS_STATS_ONLY = value;
    expect(env.EXPO_ATLAS_STATS_ONLY).toBe(true);
  });

  it.each(['0', 'false', ''])('reads %p as false', (value) => {
    process.env.EXPO_ATLAS_STATS_ONLY = value;
    expect(env.EXPO_ATLAS_STATS_ONLY).toBe(false);
  });
});
