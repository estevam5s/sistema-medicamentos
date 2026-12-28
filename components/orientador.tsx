"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ESTADOS } from "@/lib/estados";
import { orientar, SITUACOES, type Caso } from "@/lib/orientar";
const V: Partial<Caso> = { remedio: "" };
const Op = ({ on, f, a, b }: { on: boolean; f: () => void; a: string; b?: string }) => <button type="button" className="op" aria-pressed={on} onClick={f}><b>{a}</b>{b && <small>{b}</small>}</button>;
export function Orientador() {
  const [c, setC] = useState<Partial<Caso>>(V); const [p, setP] = useState(0); const [copiado, setCp] = useState(false);
  const top = useRef<HTMLDivElement>(null); const pronto = useRef(false);
  useEffect(() => { try { const s = localStorage.getItem("am:caso"); if (s) { const j = JSON.parse(s); setC(j.c); setP(j.p); } } catch {} pronto.current = true; }, []);
  useEffect(() => { if (pronto.current) try { localStorage.setItem("am:caso", JSON.stringify({ c, p })); } catch {} }, [c, p]);
  const vai = (n: number) => { setP(n); requestAnimationFrame(() => top.current?.scrollIntoView({ block: "start" })); };
  const marca = (x: Partial<Caso>) => { setC({ ...c, ...x }); setTimeout(() => vai(p + 1), 220); };
  const T = ["Qual é o remédio?", "O que aconteceu?", "Você tem receita?", "Até onde você já foi?", "Qual é a urgência?", "Em que estado você está?"];
  if (p > 5 && c.situacao && c.uf) {
    const o = orientar(c as Caso); const est = ESTADOS.find((e) => e.uf === c.uf)!;
    const texto = [o.titulo, "", o.resumo, "", ...o.passos.map((s, i) => `${i + 1}. ${s.titulo}\n   ${s.texto}`), "", "Leve com você:", ...o.documentos.map((d) => "- " + d), "", "Prazos:", ...o.prazos.map(([a, b]) => `- ${a}: ${b}`), "", "Base legal: " + o.base.join("; ")].join("\n");
    return <div ref={top} className="lado" style={{ scrollMarginTop: 100 }}>
      <div><h2>{o.titulo}</h2><p className="lead" style={{ marginBottom: 36 }}>{o.resumo}</p>
        <ol className="lp">{o.passos.map((s) => <li key={s.titulo}><h3>{s.titulo}</h3><p>{s.texto}</p>{s.link && (s.link[1].startsWith("/") ? <Link className="k" href={s.link[1]}>{s.link[0]}</Link> : <a className="k" href={s.link[1]} target="_blank" rel="noreferrer">{s.link[0]}</a>)}</li>)}</ol>
        <p className="nota">Orientação geral, montada a partir das suas respostas. Não substitui a consulta com médico, defensor ou advogado.</p></div>
      <aside className="fixo"><div className="cx" style={{ background: "#fff" }}><h3>Leve com você</h3><ul style={{ paddingLeft: 20, margin: "12px 0 0" }}>{o.documentos.map((d) => <li key={d}>{d}</li>)}</ul></div>
        {o.prazos.length > 0 && <div className="cx" style={{ background: "#fff" }}><h3>Prazos</h3>{o.prazos.map(([a, b]) => <p key={a}><b style={{ color: "#111" }}>{a}:</b> {b}</p>)}</div>}
        <div className="cx" style={{ background: "#fff" }}><h3>Base legal</h3><p>{o.base.join(". ")}.</p><p>Estado: {est.nome}</p></div>
        <div className="nao" style={{ display: "grid", gap: 10 }}>{o.modelo && <Link className="b a" href={`/documentos?modelo=${o.modelo}&remedio=${encodeURIComponent(c.remedio || "")}`}>Gerar o documento</Link>}<button className="b" onClick={() => print()}>Imprimir o roteiro</button><button className="b v" onClick={() => navigator.clipboard.writeText(texto).then(() => setCp(true))}>{copiado ? "Copiado" : "Copiar o texto"}</button><button className="b v" onClick={() => { setC(V); setCp(false); vai(0); }}>Começar de novo</button></div></aside>
    </div>;
  }
  const passo = Math.min(p, 5);
  return <div ref={top} style={{ scrollMarginTop: 110 }}>
    <div style={{ display: "flex", justifyContent: "space-between", gap: 20, marginBottom: 12, fontWeight: 600 }}><span aria-live="polite">Pergunta {passo + 1} de 6</span>{passo > 0 && <button onClick={() => vai(passo - 1)} style={{ background: "none", border: 0, textDecoration: "underline", textUnderlineOffset: 4, cursor: "pointer", fontWeight: 600 }}>Voltar</button>}</div>
    <div className="barra"><i style={{ width: `${(passo / 6) * 100 + 6}%` }} /></div>
    <h2 style={{ margin: "44px 0 30px" }}>{T[passo]}</h2>
    {passo === 0 && <form onSubmit={(e) => { e.preventDefault(); vai(1); }} style={{ display: "grid", gap: 18, maxWidth: 620 }}><label className="cp"><span>Nome na receita</span><input className="i" autoComplete="off" value={c.remedio} onChange={(e) => setC({ ...c, remedio: e.target.value })} placeholder="Ex.: losartana 50 mg" /><small>Se não souber, deixe em branco e siga.</small></label><div><button className="b">Continuar</button></div></form>}
    {passo === 1 && <div className="ops">{SITUACOES.map((s) => <Op key={s.id} on={c.situacao === s.id} f={() => marca({ situacao: s.id })} a={s.nome} b={s.texto} />)}</div>}
    {passo === 2 && <div className="ops tres"><Op on={c.receita === "sus"} f={() => marca({ receita: "sus" })} a="Sim, do SUS" b="De posto, UPA ou hospital público" /><Op on={c.receita === "particular"} f={() => marca({ receita: "particular" })} a="Sim, particular" b="De consultório ou do plano" /><Op on={c.receita === "nao"} f={() => marca({ receita: "nao" })} a="Ainda não" b="Ou já venceu" /></div>}
    {passo === 3 && <div className="ops tres"><Op on={c.etapa === "inicio"} f={() => marca({ etapa: "inicio" })} a="Estou começando" b="Ainda não pedi em lugar nenhum" /><Op on={c.etapa === "pedido"} f={() => marca({ etapa: "pedido" })} a="Já pedi" b="Responderam de boca ou estou esperando" /><Op on={c.etapa === "negativa"} f={() => marca({ etapa: "negativa" })} a="Tenho a recusa" b="Por escrito, com ou sem motivo" /></div>}
    {passo === 4 && <div className="ops tres"><Op on={c.urgencia === "normal"} f={() => marca({ urgencia: "normal" })} a="Dá para esperar" b="Ainda tenho remédio para algumas semanas" /><Op on={c.urgencia === "breve"} f={() => marca({ urgencia: "breve" })} a="Acaba em dias" b="Ou já fiquei sem" /><Op on={c.urgencia === "risco"} f={() => marca({ urgencia: "risco" })} a="Há risco agora" b="A pessoa está mal ou pode piorar" /></div>}
    {passo === 5 && <form onSubmit={(e) => { e.preventDefault(); if (c.uf) vai(6); }} style={{ display: "grid", gap: 18, maxWidth: 620 }}><label className="cp"><span>Estado</span><select className="i" required value={c.uf ?? ""} onChange={(e) => setC({ ...c, uf: e.target.value })}><option value="" disabled>Escolha</option>{ESTADOS.map((e) => <option key={e.uf} value={e.uf}>{e.nome}</option>)}</select><small>Usado só para mostrar os links da sua região.</small></label><div><button className="b">Ver meu caminho</button></div></form>}
  </div>;
}
