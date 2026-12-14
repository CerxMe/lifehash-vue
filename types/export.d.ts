import type { DefineComponent, Plugin } from 'vue';

export type LifeHashVersion = 0 | 1 | 2 | 3 | 4;

export interface PluginOptions {
  workerUrl?: string;
}

export declare const Identicon: DefineComponent<{
  input: string;
  version?: LifeHashVersion;
}>;

export declare const plugin: Plugin<[options?: PluginOptions]>;
