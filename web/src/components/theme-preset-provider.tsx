'use client';

import { useThemePreset } from '@/lib/hooks/use-theme-preset';

interface ThemePresetProviderProps {
  children: React.ReactNode;
}

export function ThemePresetProvider({ children }: ThemePresetProviderProps) {
  useThemePreset();
  return <>{children}</>;
}
