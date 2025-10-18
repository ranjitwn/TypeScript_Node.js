declare module 'complex-library' {
  interface ConfigOptions {
    enableLogging: boolean;
    maxProcessCount: number;
  }

  export class DataProcessor {
    constructor(options: ConfigOptions);
    process(input: string): string;
    reset(): void;
  }

  export function utils(input: string): string;
  export function utils(input: number): number;

  export interface EventHandler {
    on(event: string, callback: Function): void;
    off(event: string, callback: Function): void;
  }

  export const eventHandler: EventHandler;
}
