import type { CSSProperties } from 'react';

export const vars = (style: Record<string, string | number>) => style as CSSProperties;
