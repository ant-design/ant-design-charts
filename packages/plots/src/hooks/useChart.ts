import { render, unmount } from '@ant-design/charts-util';
import { useEffect, useRef } from 'react';
import { Chart, CommonConfig } from '../interface';
import { cloneDeep, createNode, isEqual, isFunction, isObject, isValidElement } from '../util';

export default function useChart<T extends Chart, U extends CommonConfig>(ChartClass: T, config: U) {
  const chart = useRef<T>(null);
  const chartOptions = useRef<U>(null);
  const container = useRef<HTMLDivElement>(null);
  const tooltip = useRef<HTMLDivElement | null>(null);
  const { onReady, onEvent } = config;

  /**
   * Get data base64
   * @param {string} type A DOMString indicating the image format. The default format type is image/png.
   * @param {number} encoderOptions A Number between 0 and 1 indicating the image quality
   */
  const toDataURL = (type = 'image/png', encoderOptions?: number) => {
    const canvas = container.current?.getElementsByTagName('canvas')[0];
    return canvas?.toDataURL(type, encoderOptions);
  };

  /**
   * Download Image
   * @param {string} name A name of image
   * @param {string} type A DOMString indicating the image format. The default format type is image/png.
   * @param {number} encoderOptions A Number between 0 and 1 indicating the image quality
   */
  const downloadImage = (name = 'download', type = 'image/png', encoderOptions?: number): string => {
    let imageName = name;
    if (name.indexOf('.') === -1) {
      imageName = `${name}.${type.split('/')[1]}`;
    }
    const base64 = toDataURL(type, encoderOptions);
    let a: HTMLAnchorElement | null = document.createElement('a');
    a.href = base64;
    a.download = imageName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    a = null;
    return imageName;
  };

  // 同一图表复用浮窗节点，避免多个图表互相移走对方的浮窗。
  const renderTooltip = (node: React.ReactElement) => {
    const mount = (tooltip.current ??= document.createElement('div'));
    render(node, mount);
    return mount;
  };

  const processConfig = (cfg: object, inTooltip = false) => {
    let result = cfg;
    Object.keys(cfg).forEach((key) => {
      const current = cfg[key];
      const isTooltip = inTooltip || key === 'tooltip';
      let next = current;
      if (isFunction(current) && isValidElement(`${current}`)) {
        const renderNode = isTooltip ? renderTooltip : createNode;
        next = (...args) => renderNode(current(...args));
      } else if (isObject(current)) {
        next = processConfig(current, isTooltip);
      }
      // 只复制需要包装 JSX 回调的配置路径，避免改写其他图表共享的配置。
      if (!Object.is(next, current)) {
        if (result === cfg) result = Array.isArray(cfg) ? cfg.slice() : { ...cfg };
        result[key] = next;
      }
    });
    return result;
  };

  useEffect(() => {
    if (chart.current && !isEqual(chartOptions.current, config)) {
      chartOptions.current = cloneDeep(config);
      chart.current.update(processConfig(config));
      chart.current.render();
    }
  }, [config]);

  useEffect(() => {
    if (!container.current) {
      return () => null;
    }
    if (!chartOptions.current) {
      chartOptions.current = cloneDeep(config);
    }
    const chartInstance: T = new (ChartClass as any)(container.current, { ...processConfig(config) });

    chartInstance.toDataURL = toDataURL;
    chartInstance.downloadImage = downloadImage;
    chartInstance.render();
    chart.current = chartInstance;
    if (onReady) {
      onReady(chartInstance);
    }
    const handler = (event) => {
      if (onEvent) {
        onEvent(chartInstance, event);
      }
    };
    chartInstance.on('*', handler);

    // 组件销毁时销毁图表
    return () => {
      if (chart.current) {
        chart.current.destroy();
        chart.current.off('*', handler);
        chart.current = undefined;
      }
      if (tooltip.current) {
        unmount(tooltip.current);
        tooltip.current = null;
      }
    };
  }, []);

  return {
    chart,
    container,
  };
}
