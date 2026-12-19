/// <reference types="vite/client" />

interface Window {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  claude?: {
    hot?: {
      snapshot?: (fn: () => unknown) => void;
      ready?: (fn: (data: unknown) => void) => void;
      data?: unknown;
    };
  };
}
