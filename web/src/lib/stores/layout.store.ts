import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ThemePresetKey } from '@/config/theme-presets';
import type { FontThemeKey } from '@/config/fonts';

export type LayoutMode = 'vertical' | 'horizontal';

export type SidebarState = 'expanded' | 'collapsed';

interface LayoutState {
  layoutMode: LayoutMode;
  sidebarState: SidebarState;
  hasHydrated: boolean;
  settingsPanelOpen: boolean;
  showSettingsTrigger: boolean;
  colorTheme: ThemePresetKey;
  fontTheme: FontThemeKey;
}

interface LayoutActions {
  setLayoutMode: (mode: LayoutMode) => void;
  toggleLayoutMode: () => void;
  setSidebarState: (state: SidebarState) => void;
  toggleSidebar: () => void;
  setHasHydrated: (state: boolean) => void;
  setSettingsPanelOpen: (open: boolean) => void;
  toggleSettingsPanel: () => void;
  setShowSettingsTrigger: (show: boolean) => void;
  setColorTheme: (theme: ThemePresetKey) => void;
  setFontTheme: (font: FontThemeKey) => void;
}

type LayoutStore = LayoutState & LayoutActions;

export const useLayoutStore = create<LayoutStore>()(
  persist(
    (set, get) => ({
      layoutMode: 'vertical',
      sidebarState: 'expanded',
      hasHydrated: false,
      settingsPanelOpen: false,
      showSettingsTrigger: true,
      colorTheme: 'default',
      fontTheme: 'inter',

      setLayoutMode: (mode) => set({ layoutMode: mode }),

      toggleLayoutMode: () =>
        set({ layoutMode: get().layoutMode === 'vertical' ? 'horizontal' : 'vertical' }),

      setSidebarState: (state) => set({ sidebarState: state }),

      toggleSidebar: () =>
        set({ sidebarState: get().sidebarState === 'expanded' ? 'collapsed' : 'expanded' }),

      setHasHydrated: (state) => set({ hasHydrated: state }),

      setSettingsPanelOpen: (open) => set({ settingsPanelOpen: open }),

      toggleSettingsPanel: () => set({ settingsPanelOpen: !get().settingsPanelOpen }),

      setShowSettingsTrigger: (show) => set({ showSettingsTrigger: show }),

      setColorTheme: (theme) => set({ colorTheme: theme }),
      setFontTheme: (font) => set({ fontTheme: font }),
    }),
    {
      name: 'layout-storage',
      partialize: (state) => ({
        layoutMode: state.layoutMode,
        sidebarState: state.sidebarState,
        showSettingsTrigger: state.showSettingsTrigger,
        colorTheme: state.colorTheme,
        fontTheme: state.fontTheme,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);
