/// <reference types="vite/client" />

/** Build-time test switch (vite.config.ts): true only for `OPENHVAC_TEST_BYPASS=1 npm run build`. */
declare const __TEST_BYPASS_GUARDS__: boolean;

declare module "*.css?inline" {
  const content: string;
  export default content;
}

