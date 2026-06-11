// StyleProvider.tsx
import '../global.css'; // 👈 The global css import lives safely hidden in here now!

import type React from 'react';

export function StyleProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}