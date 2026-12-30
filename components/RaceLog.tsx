"use client";
import { useEffect, useRef, useState, useCallback } from "react";
import { RACES, YEARS, raceDate, raceYear, type Lang } from "@/lib/content";
import type { Dict } from "@/lib/dict";

type F = "all" | "Road" | "Trail" | "Multi" | "pod";

export default function RaceLog({ d, lang }: { d: Dict["log"]; lang: Lang }) {
  const [f, setF] = useState<F>("all");
  const [y, setY] = useState<string>("all");
  const [more, setMore] = useState(false);
  const shell = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const ar = lang === "ar";

  const sync = useCallback(() => {
    const s = scroller.current;
    if (!s) return;
    const overflows = s.scrollWidth - s.clientWidth > 4;
    const atEnd = Math.abs(s.scrollLeft) + s.clientWidth >= s.scrollWidth - 4;
    setMore(overflows && !atEnd);
  }, []);

  useEffect(() => {
    sync();
    const s = scroller.current;
    s?.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync, { passive: true });
    return () => { s?.removeEventListener("scroll", sync); window.removeEventListener("resize", sync); };
  }, [sync, f, y]);

  const rows = RACES.filter((r) => {
    if (y !== "all" && raceYear(r) !== y) return false;
    if (f === "all") return true;
    if (f === "pod") return (r.oa !== null && r.oa <= 3) || (r.ag !== null && r.ag <= 3);
    return r.t === f;
  });

  const rank = (v: number | null) => {
    if (v === null) return <span className="t-dash">—</span>;
    return <span className={`rk ${v === 1 ? "rk-1" : v <= 3 ? "rk-3" : ""}`}>{v}</span>;
  };

  const btns: [F, string][] = [
    ["all", d.filters.all], ["Road", d.filters.road],
    ["Trail", d.filters.trail], ["Multi", d.filters.multi], ["pod", d.filters.pod],
  ];

  return (
    <>
      <div className="filters" role="group" aria-label={d.tag}>
        {btns.map(([k, label]) => (
          <button key={k} className="fbtn" aria-pressed={f === k} onClick={() => setF(k)}>{label}</button>
        ))}
      </div>
      <div className="filters filters-y" role="group" aria-label={d.filters.years}>
        {["all", ...YEARS].map((k) => (
          <button key={k} className="fbtn" aria-pressed={y === k} onClick={() => setY(k)}>
            {k === "all" ? d.filters.years : k}
          </button>
        ))}
      </div>

      <div ref={shell} className={`tshell${more ? " more" : ""}`}>
        <div className="swipe"><span>→</span> {d.swipe}</div>
        <div ref={scroller} className="tscroll">
          <table className="log">
            <caption className="sr-only">{d.sub}</caption>
            <thead>
              <tr>{d.th.map((h) => <th key={h} scope="col">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.n + r.iso}>
                  <td>
                    <span className="t-name">{ar ? r.nA : r.n}</span>
                    {r.o !== "—" && <span className="t-org">{ar ? r.oA : r.o}</span>}
                    {r.x && <span className="t-org">{ar ? r.xA : r.x}</span>}
                    {r.l && <a className="t-link" href={r.l} target="_blank" rel="noopener">{d.official}</a>}
                  </td>
                  <td className="t-num">{raceDate(r, lang)}</td>
                  <td><span className={`pill pill-${r.t.toLowerCase()}`}>{r.t === "Road" ? d.road : r.t === "Trail" ? d.trail : d.multi}</span></td>
                  <td className="t-num">{r.k ? `${r.k} ${d.km}` : <span className="t-dash">—</span>}</td>
                  <td className="t-time">{r.g ?? <span className="t-dash">—</span>}</td>
                  <td className="t-num">{r.e !== null ? `${r.e} ${d.m}` : <span className="t-dash">—</span>}</td>
                  <td>{rank(r.oa)}</td>
                  <td>{rank(r.ag)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="log-note">{d.note}</p>
    </>
  );
}
