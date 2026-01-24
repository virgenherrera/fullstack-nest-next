import { renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useHealth } from './useHealth';

describe('useHealth', () => {
  it('returns loading then data', async () => {
    // Arrange
    const fetcher = vi.fn().mockResolvedValue({ status: 'OK' });

    // Act
    const { result } = renderHook(() => useHealth({ fetcher }));

    // Assert
    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toEqual({ status: 'OK' });
    expect(result.current.error).toBeNull();
  });

  it('returns error when fetcher rejects', async () => {
    // Arrange
    const fetcher = vi.fn().mockRejectedValue(new Error('Boom'));

    // Act
    const { result } = renderHook(() => useHealth({ fetcher }));

    // Assert
    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toBeNull();
    expect(result.current.error?.message).toBe('Boom');
  });
});
