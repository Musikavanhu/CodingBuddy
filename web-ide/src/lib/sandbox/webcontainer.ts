import { WebContainer } from '@webcontainer/api';

// Store the boot *promise* — not the resolved instance — so that all
// concurrent callers (Terminal + page.tsx) await the same single boot.
// This eliminates the "Only a single WebContainer instance can be booted"
// error caused by React 18 Strict Mode's double-invocation of useEffect.
let bootPromise: Promise<WebContainer> | null = null;

export function getWebContainer(): Promise<WebContainer> {
  if (!bootPromise) {
    bootPromise = WebContainer.boot();
  }
  return bootPromise;
}

