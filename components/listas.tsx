"use client";
import { useEffect, useState } from "react";
import { ESTADOS } from "@/lib/estados";
import { GLOSSARIO, LEIS, PERGUNTAS } from "@/lib/leis";
import { Perguntas } from "./blocos";
const limpo = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const Busca = ({ v, f, n }: { v: string; f: (s: string) => void; n: string }) => <label className="cp" style={{ maxWidth: 560 }}><span>{n}</span><input className="i" type="search" value={v} onChange={(e) => f(e.target.value)} /></label>;
const Filtros = ({ a, v, f }: { a: string[]; v: string; f: (s: string) => void }) => <div className="filtros" role="group" aria-label="Filtrar">{["Todos", ...a].map((x) => <button key={x} aria-pressed={x === v} onClick={() => f(x)}>{x}</button>)}</div>;
export function Leis() {
  const [q, setQ] = useState(""); const [t, setT] = useState("Todos");
  const l = LEIS.filter((x) => (t === "Todos" || x.tema === t) && limpo(x.nome + x.diz + x.use).includes(limpo(q)));
  return <><Busca v={q} f={setQ} n="Procurar por número ou assunto" /><Filtros a={["SUS", "Preço", "Plano", "Qualidade", "Justiça", "Atendimento"]} v={t} f={setT} /><p aria-live="polite" style={{ marginBottom: 20 }}>{l.length} {l.length === 1 ? "norma" : "normas"}</p><div className="g2">{l.map((x) => <article className="cx" key={x.nome}><small style={{ fontWeight: 700, color: "var(--verde2)" }}>{x.tipo}</small><h3>{x.nome}</h3><p>{x.diz}</p><p><b style={{ color: "#111" }}>Quando usar:</b> {x.use}</p><p><a href={x.url} target="_blank" rel="noreferrer" style={{ fontWeight: 700, color: "#111" }}>Ler o texto oficial</a></p></article>)}</div></>;
}
export function Glossario() {
  const [q, setQ] = useState(""); const l = GLOSSARIO.filter(([a, b]) => limpo(a + b).includes(limpo(q)));
  return <><Busca v={q} f={setQ} n="Procurar uma sigla ou palavra" /><dl className="g2 mts">{l.map(([a, b]) => <div className="cx" key={a}><dt style={{ fontWeight: 700, fontSize: 22 }}>{a}</dt><dd style={{ margin: "8px 0 0", color: "var(--cinza)" }}>{b}</dd></div>)}</dl>{!l.length && <p>Nada com “{q}”.</p>}</>;
}
export function Faq() {
  const [t, setT] = useState("Todos");
  return <><Filtros a={["Começo", "SUS", "Plano", "Justiça", "Este site"]} v={t} f={setT} /><Perguntas itens={PERGUNTAS.filter((p) => t === "Todos" || p.g === t)} /></>;
}
export function Estados() {
  const [uf, setUf] = useState("SC"); useEffect(() => { try { const u = JSON.parse(localStorage.getItem("am:caso") || "{}").c?.uf; if (u) setUf(u); } catch {} }, []);
  const e = ESTADOS.find((x) => x.uf === uf)!;
  return <><label className="cp" style={{ maxWidth: 420 }}><span>Escolha o estado</span><select className="i" value={uf} onChange={(x) => setUf(x.target.value)}>{ESTADOS.map((x) => <option key={x.uf} value={x.uf}>{x.nome}</option>)}</select></label><div className="g3 mts" aria-live="polite">{[["Secretaria de Saúde", "Farmácia do estado, componente especializado e ouvidoria estadual.", e.saude], ["Defensoria Pública", "Atendimento jurídico gratuito contra estado, município ou plano.", e.defensoria], ["Ministério Público", "Faltas que atingem muita gente e proteção de crianças, idosos e pessoas com deficiência.", e.mp]].map(([a, b, u]) => <a className="cx" key={a} href={u} target="_blank" rel="noreferrer"><h3>{a}<br />{e.nome}</h3><p>{b}</p><span className="ir">{new URL(u).hostname.replace("www.", "")}</span></a>)}</div></>;
}
export function Checagem({ id, itens, titulo }: { id: string; titulo: string; itens: [string, string][] }) {
  const [m, setM] = useState<boolean[]>([]); const [ok, setOk] = useState(false);
  useEffect(() => { try { setM(JSON.parse(localStorage.getItem("am:" + id) || "[]")); } catch {} }, [id]);
  const muda = (i: number) => { const x = itens.map((_, k) => (k === i ? !m[k] : !!m[k])); setM(x); try { localStorage.setItem("am:" + id, JSON.stringify(x)); } catch {} };
  const n = itens.filter((_, i) => m[i]).length;
  const copia = () => navigator.clipboard.writeText(`${titulo}\n\n` + itens.map(([a, b], i) => `[${m[i] ? "x" : " "}] ${a}: ${b}`).join("\n") + `\n\n${n} de ${itens.length} atendidos.`).then(() => { setOk(true); setTimeout(() => setOk(false), 2000); });
  return <div><div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, marginBottom: 10 }}><span>{n} de {itens.length}</span><span>{n === itens.length ? "Tudo reunido" : `Faltam ${itens.length - n}`}</span></div><div className="barra"><i style={{ width: `${(n / itens.length) * 100}%` }} /></div><div style={{ display: "grid", gap: 12, marginTop: 22 }}>{itens.map(([a, b], i) => <label className="ck" key={a}><input type="checkbox" checked={!!m[i]} onChange={() => muda(i)} /><span><b>{a}</b><small>{b}</small></span></label>)}</div><p style={{ marginTop: 20 }}><button className="b v p" onClick={copia}>{ok ? "Copiado" : "Copiar o resumo"}</button></p></div>;
}
