import { Check, Minus } from 'lucide-react';
import { Reveal } from '../Reveal';
import { Frame, moves, type BlockBase } from './Frame';
import { RowTable } from './table';

export interface CompareTableProps extends BlockBase {
  columns: string[];
  rows: string[][];
  highlight?: number;
  corner?: string;
}

const YES = /^(yes|y|true|included|✓)$/i;
const NO = /^(no|n|false|—|-|✗)$/i;

export function CompareTable(p: CompareTableProps) {
  const { columns, rows, highlight, corner = '' } = p;
  const stagger = moves(p, 'stagger');
  const cell = (v: string) => {
    if (YES.test(v.trim())) return <span className="inline-flex"><Check aria-hidden="true" className="size-5 text-[color:var(--mark-text)]" /><span className="sr-only">Yes</span></span>;
    if (NO.test(v.trim())) return <span className="inline-flex"><Minus aria-hidden="true" className="size-5 text-muted-foreground" /><span className="sr-only">No</span></span>;
    return v;
  };
  const table = (
    <RowTable
      caption={p.heading}
      lines={p.lines !== false}
      stagger={stagger}
      columns={[{ label: corner || 'Feature' }, ...columns.map((label, i) => ({ label, align: 'center' as const, highlight: i === highlight }))]}
      rows={rows.map((r) => r.map((v, c) => (c === 0 ? v : cell(v))))}
    />
  );
  return <Frame {...p}>{moves(p, 'reveal') && !stagger ? <Reveal>{table}</Reveal> : table}</Frame>;
}
