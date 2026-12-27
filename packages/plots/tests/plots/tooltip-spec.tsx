import type { Chart } from '@antv/g2';
import { cleanup, render, waitFor } from '@testing-library/react';
import React, { act } from 'react';
import { afterEach, describe, expect, it } from 'vitest';
import { DualAxes } from '../../src';

describe('Custom tooltips', () => {
  afterEach(async () => {
    await act(async () => cleanup());
  });

  it('keeps a separate tooltip for each chart sharing the same interaction', async () => {
    const interaction = {
      tooltip: { wait: 0, render: (_, { title }) => <span className="custom-tooltip">{title}</span> },
    };
    const mount = async () => {
      let chart: Chart;
      const view = render(
        <DualAxes
          width={400}
          height={300}
          autoFit={false}
          animate={false}
          data={[
            { year: '2023', sales: 3, cost: 7 },
            { year: '2024', sales: 6, cost: 5 },
          ]}
          xField="year"
          children={[
            { type: 'interval', yField: 'sales' },
            { type: 'line', yField: 'cost' },
          ]}
          interaction={interaction}
          onReady={(plot) => {
            plot.chart.on('afterrender', () => {
              chart = plot.chart;
            });
          }}
        />,
      );
      await waitFor(() => expect(chart).toBeDefined());
      const show = (x: string) => {
        chart.emit('tooltip:show', { data: { data: { x } } });
      };
      return { show, tooltip: () => view.container.querySelector('.custom-tooltip'), unmount: view.unmount };
    };
    const first = await mount();
    const second = await mount();
    await act(async () => {
      first.show('2023');
      second.show('2024');
    });
    await waitFor(() => {
      expect(first.tooltip()?.textContent).toBe('2023');
      expect(second.tooltip()?.textContent).toBe('2024');
    });

    const node = first.tooltip();
    await act(async () => first.show('2024'));
    await waitFor(() => expect(first.tooltip()?.textContent).toBe('2024'));
    expect(first.tooltip()).toBe(node);

    await act(async () => first.unmount());
    expect(node.parentNode).toBeNull();
    expect(second.tooltip()?.textContent).toBe('2024');
  });
});
