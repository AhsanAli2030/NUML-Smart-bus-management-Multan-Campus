import { ChartMotion } from "./chart-motion";
import { ChartSvg } from "./core/render";
import { buildBox, buildVariant, type Box, type ChartDef, type Collection, type Size, type Variant } from "./core/shell";

export type ChartColor = "cat-1" | "cat-2" | "cat-3" | "cat-4";
export type ChartMode = "chartory-dark" | "chartory-light" | "ember" | "ember-light";
export type ChartViewProps = {
  def: ChartDef;
  size?: Size; legend?: boolean;
  color?: ChartColor; mode?: ChartMode; className?: string;
  data?: unknown;
  states?: unknown[];
  interval?: number;
  controls?: boolean;
  decorative?: boolean;
  box?: Box;
  describe?: ChartDef["describe"];
  id?: string;
  collection?: Collection | "both";
};

export const SR_ONLY = { position: "absolute", width: 1, height: 1, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", border: 0 } as const;

const built = new Map<string, Variant>();
function variantOf(def: ChartDef, size: Size, legend: boolean, data: unknown, col: Collection): Variant {
  if (data !== undefined) return buildVariant(def, size, legend, data, col);
  const key = `${def.no}:${size}:${legend}:${col}`;
  let v = built.get(key);
  if (!v) { v = buildVariant(def, size, legend, undefined, col); built.set(key, v); }
  return v;
}

const nameOf = (def: ChartDef) => def.slug.replace(/-/g, " ").replace(/^./, (c) => c.toUpperCase());

export function ChartView({ def, size = "m", legend = true, color, mode, className, data, states, interval, controls, decorative, box, describe, id, collection = "hearth" }: ChartViewProps) {
  const lg = legend && !!def.legend;
  const cols: Collection[] = collection === "both" ? ["hearth", "signal"] : [collection];
  const variants = cols.map((col) => (box ? buildBox(def, box, data, col) : variantOf(def, size, lg, data, col)));
  const v = variants[0];
  const idBase = `c${def.no}${box ? "b" + (id ?? "") : size}${v.legend ? "l" : ""}${color?.slice(4) ?? ""}${mode ? mode.replace(/[^a-z]/g, "") : ""}${!box && id ? id : ""}`;
  const own = describe ?? (data === undefined ? def.describe : null);
  const title = own?.title ?? nameOf(def), summary = own?.summary ?? "";
  const motion = (col: Collection, vv: Variant, ib: string) => (
    <ChartMotion
      interval={interval}
      controls={controls}
      states={states?.map((d, i) => { const st = box ? buildBox(def, box, d, col) : buildVariant(def, size, lg, d, col); return <ChartSvg key={i} marks={st.marks} w={st.w} h={st.h} idBase={`${ib}s${i + 1}`} title={title} desc={summary} />; })}
    >
      <ChartSvg marks={vv.marks} w={vv.w} h={vv.h} idBase={ib} title={title} desc={summary} />
    </ChartMotion>
  );
  return (
    <figure data-theme={mode} data-chart-color={color} className={className} style={{ margin: 0, width: v.w }} aria-hidden={decorative || undefined}>
      {cols.length === 2 ? (
        <>
          <div className="signal:hidden">{motion("hearth", variants[0], idBase)}</div>
          <div className="hidden signal:block">{motion("signal", variants[1], idBase + "g")}</div>
        </>
      ) : motion(cols[0], v, cols[0] === "signal" ? idBase + "g" : idBase)}
      {!decorative && own && <div style={SR_ONLY}><table>
        <caption>{title}</caption>
        <thead><tr>{own.table.head.map((h, i) => (h ? <th key={h} scope="col">{h}</th> : <td key={`h${i}`} />))}</tr></thead>
        <tbody>{own.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => (j || !c ? <td key={j}>{c}</td> : <th key={j} scope="row">{c}</th>))}</tr>)}</tbody>
      </table></div>}
    </figure>
  );
}
