'use client';

import { RootProvider } from 'fumadocs-ui/provider/next';
import type { ReactNode } from 'react';

// next-themes renders an inline <script> to prevent theme flashing.
// On the server it must stay executable JavaScript; on the client we mark it
// as a non-JS data block so React 19 does not warn about rendering a script tag.
const scriptType =
  typeof window === 'undefined' ? 'text/javascript' : 'application/json';

export function Provider({ children }: { children: ReactNode }) {
  return (
    <RootProvider theme={{ scriptProps: { type: scriptType } }}>
      {children}
    </RootProvider>
  );
}
