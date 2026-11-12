/// <reference types="vite/client" />

declare module "*.css?inline" {
  const content: string;
  export default content;
}

declare const __ENABLE_DEBUG_DRAWER__: boolean;
