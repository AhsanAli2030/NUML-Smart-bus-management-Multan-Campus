const SIGNATURE = 'Encountered a script tag while rendering React component';

declare global {
  var __ndThemeWarningPatched: boolean | undefined;
}

if (typeof window !== 'undefined' && process.env.NODE_ENV !== 'production' && !globalThis.__ndThemeWarningPatched) {
  globalThis.__ndThemeWarningPatched = true;

  const original = console.error;
  console.error = (...args: unknown[]) => {
    if (typeof args[0] === 'string' && args[0].includes(SIGNATURE)) {
      return;
    }
    original(...args);
  };
}

export {};
