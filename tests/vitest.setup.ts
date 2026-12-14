import { vi } from 'vitest';
import 'vitest-canvas-mock';
import 'whatwg-fetch';

vi.spyOn(console, 'warn').mockReturnValue(undefined);
Object.defineProperty(URL, 'createObjectURL', { writable: true, value: vi.fn() });
vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);

vi.stubGlobal(
  'Worker',
  class WorkerMock {
    readonly url: string;
    onmessage = vi.fn();

    constructor(url: string) {
      this.url = url;
    }

    postMessage(message: unknown) {
      this.onmessage(message);
    }
  },
);
