import { expect, test } from 'vitest';
import * as maps from '../src';

test('exports DotMap without exposing its internal MapView', () => {
  expect(maps.DotMap).toBeDefined();
  expect(maps).not.toHaveProperty('MapView');
});
