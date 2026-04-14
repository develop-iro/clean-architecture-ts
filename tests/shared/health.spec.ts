import { describe, expect, it } from 'vitest';
import { healthCheck } from '../../src/shared/health';

describe('healthCheck', () => {
  it('should return OK health status', () => {
    expect(healthCheck()).toEqual({ status: 'ok' });
  });
});
