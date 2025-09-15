'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';

type Attribute = 'class' | 'data-theme' | 'style' | 'data-theme-attribute';

type ThemeProviderProps = Omit<React.ComponentProps<typeof NextThemesProvider>, 'children' | 'attribute'> & {
  children: React.ReactNode;
  attribute?: Attribute;
};

export function ThemeProvider({ 
  children, 
  attribute = 'class',
  ...props 
}: ThemeProviderProps) {
  return (
    <NextThemesProvider
      attribute={attribute as 'class'}
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
