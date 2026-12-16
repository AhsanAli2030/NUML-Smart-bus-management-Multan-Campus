import type { Kit } from "./kit";
import type { Frame } from "./node";

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- each plot passes its own data type
export type SignalPlot = (K: Kit, p: Frame, w: number, o: any) => Frame;

export type SignalParts = {
  isSignalStyle: (s: string) => boolean;
  mapStyle: (s: string) => string;
  tx: (s: string | number) => string;
  styleCard: (card: Frame) => void;
  legend: (p: Frame, items: [string, string][]) => Frame;
  post: (pl: Frame, pw: number, PH: number) => void;
  mapPaints: (root: Frame) => void;
  settle: (root: Frame) => void;
  SIGNAL_H: Record<"xs" | "s" | "m" | "l", number>;
  plots: Record<string, SignalPlot>;
};

let parts: SignalParts | null = null;

export function setSignal(p: SignalParts): void {
  parts = p;
}

const MISSING = 'The Signal collection comes with Chartory Code and Complete: run npx shadcn add @chartory/signal, then import "@/lib/chartory/charts/signal" once (for example in your root layout). Hearth (the default collection) needs neither.';

export function signal(): SignalParts {
  if (!parts) throw new Error(MISSING);
  return parts;
}

export function signalPlot(name: string): SignalPlot {
  const p = signal().plots[name];
  if (!p) throw new Error(`Chartory: no Signal renderer for the ${name} plot.`);
  return p;
}
