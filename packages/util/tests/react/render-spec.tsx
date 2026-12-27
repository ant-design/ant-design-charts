import React, { act } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, unmount } from '../../src';

describe('React rendering', () => {
  it('waits for ReactDOM when two containers render for the first time', async () => {
    const first = document.createElement('div');
    const second = document.createElement('div');
    const spyWarn = vi.spyOn(console, 'warn');

    await act(async () => {
      await Promise.all([
        render(React.createElement('span', null, 'first'), first),
        render(React.createElement('span', null, 'second'), second),
      ]);
    });
    expect(spyWarn).not.toHaveBeenCalled();
    expect(first.textContent).toBe('first');
    expect(second.textContent).toBe('second');

    await act(async () => {
      await Promise.all([unmount(first), unmount(second)]);
    });
    expect(first.textContent).toBe('');
    expect(second.textContent).toBe('');
  });
});
