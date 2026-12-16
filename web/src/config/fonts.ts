export interface FontConfig {
  label: string;
  variable: string;
  fontFamily: string;
}

export const fontOptions: Record<string, FontConfig> = {
  'modern-sans': {
    label: 'Modern Sans',
    variable: '--font-modern-sans',
    fontFamily: 'Manrope, Inter, "Avenir Next", "Helvetica Neue", Arial, sans-serif',
  },
  'serif-display': {
    label: 'Serif Display',
    variable: '--font-serif-display',
    fontFamily: '"Iowan Old Style", "Palatino Linotype", "Book Antiqua", Georgia, serif',
  },
  inter: {
    label: 'Inter',
    variable: '--font-inter',
    fontFamily: 'Inter, "Helvetica Neue", Arial, sans-serif',
  },
  manrope: {
    label: 'Manrope',
    variable: '--font-manrope',
    fontFamily: 'Manrope, Inter, "Helvetica Neue", Arial, sans-serif',
  },
  'plus-jakarta': {
    label: 'Plus Jakarta',
    variable: '--font-plus-jakarta',
    fontFamily: '"Plus Jakarta Sans", Inter, "Helvetica Neue", Arial, sans-serif',
  },
  roboto: {
    label: 'Roboto',
    variable: '--font-roboto',
    fontFamily: 'Roboto, "Helvetica Neue", Arial, sans-serif',
  },
  geist: {
    label: 'Geist',
    variable: '--font-geist-sans',
    fontFamily: 'Inter, "Helvetica Neue", Arial, sans-serif',
  },
  system: {
    label: 'System',
    variable: '--font-system',
    fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  },
  'design-system': {
    label: 'Design System',
    variable: '--font-primary',
    fontFamily: 'var(--font-primary), var(--font-geist-sans)',
  },
};

export type FontThemeKey = keyof typeof fontOptions;

export const fontOptionKeys = Object.keys(fontOptions) as FontThemeKey[];

export function getFontFamily(fontKey: FontThemeKey): string {
  return fontOptions[fontKey]?.fontFamily || fontOptions['modern-sans'].fontFamily;
}
