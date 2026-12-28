"use client";
import { useEffect, useRef, useState } from "react";
import { CAMPOS, MODELOS } from "@/lib/modelos";
export function Documentos() {
  const [m, setM] = useState("pedido"); const [v, setV] = useState<Record<string, string>>({}); const [msg, setMsg] = useState(""); const pronto = useRef(false);
  useEffect(() => {
    let g: Record<string, string> = {}; try { g = JSON.parse(localStorage.getItem("am:doc") || "{}"); } catch {}
    const q = new URLSearchParams(location.search); const a = q.get("modelo"); if (a && MODELOS.some((x) => x.id === a)) setM(a);
    const r = q.get("remedio"); if (r) g.remedio = r; setV(g); pronto.current = true;
  }, []);
  useEffect(() => { if (pronto.current) try { localStorage.setItem("am:doc", JSON.stringify(v)); } catch {} }, [v]);
  const mo = MODELOS.find((x) => x.id === m)!; const texto = mo.corpo(v);
  const avisa = (t: string) => { setMsg(t); setTimeout(() => setMsg(""), 2500); };
  const baixar = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + texto], { type: "text/plain;charset=utf-8" })); a.download = `${mo.id}.txt`; a.click(); URL.revokeObjectURL(a.href); avisa("Arquivo salvo"); };
  return <>
    <div className="ops nao" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))" }}>{MODELOS.map((x) => <button type="button" className="op" key={x.id} aria-pressed={x.id === m} onClick={() => setM(x.id)}><b>{x.nome}</b><small>{x.para}</small></button>)}</div>
    <div className="doc mt">
      <div className="folha" aria-live="polite">{texto}</div>
      <form className="nao" onSubmit={(e) => e.preventDefault()} style={{ order: -1, display: "grid", gap: 16 }}><p>{mo.quando}</p>{mo.campos.map((k) => { const c = CAMPOS[k]; return <label className="cp" key={k}><span>{c.nome}</span>{c.longo ? <textarea className="i" value={v[k] ?? ""} onChange={(e) => setV({ ...v, [k]: e.target.value })} /> : <input className="i" autoComplete="off" value={v[k] ?? ""} onChange={(e) => setV({ ...v, [k]: e.target.value })} />}{c.dica && <small>{c.dica}</small>}</label>; })}
        <button className="b" onClick={() => print()}>Imprimir ou salvar em PDF</button><button className="b v" onClick={() => navigator.clipboard.writeText(texto).then(() => avisa("Texto copiado"))}>Copiar o texto</button><button className="b v" onClick={baixar}>Baixar em texto</button><button className="b v" onClick={() => { setV({}); avisa("Campos limpos"); }}>Limpar tudo</button><span role="status" style={{ fontWeight: 700, minHeight: 28 }}>{msg}</span></form>
    </div></>;
}
