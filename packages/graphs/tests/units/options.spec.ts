import { describe, expect, it } from 'vitest';
import { mergeOptions } from '../../src/core/utils/options';

describe('mergeOptions', () => {
  it('preserves default node styles while overriding configured values', () => {
    const defaults = { node: { style: { fill: 'blue', lineWidth: 2 } } };
    const options = { node: { style: { fill: 'red' } } };

    expect(mergeOptions(defaults, options).node.style).toEqual({ fill: 'red', lineWidth: 2 });
    expect(defaults.node.style.fill).toBe('blue');
  });

  it('replaces graph data instead of merging it with the defaults', () => {
    const defaults = { data: { nodes: [{ id: 'a' }, { id: 'b' }], edges: [{ source: 'a', target: 'b' }] } };
    const data = { nodes: [{ id: 'c' }] };

    expect(mergeOptions(defaults, { data }).data).toEqual(data);
  });
});
