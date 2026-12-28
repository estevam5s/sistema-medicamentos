"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { NAV, ROTAS } from "@/lib/rotas";
import { GLOSSARIO, PERGUNTAS } from "@/lib/leis";
import { Marca } from "./arte";
const limpo = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
export function Topo() {
  const cam = usePathname(); const ir = useRouter();
  const [rolou, setR] = useState(false); const [aberto, setA] = useState(false); const [q, setQ] = useState(""); const [i, setI] = useState(0);
  useEffect(() => { const f = () => setR(scrollY > 60); f(); addEventListener("scroll", f, { passive: true }); return () => removeEventListener("scroll", f); }, []);
  useEffect(() => { setA(false); setQ(""); }, [cam]);
  useEffect(() => { document.body.style.overflow = aberto ? "hidden" : ""; }, [aberto]);
  const achados = useMemo(() => {
    const t = limpo(q.trim()); if (t.length < 2) return [];
    const base = [...ROTAS.map((r) => ({ h: r.href, a: r.nome, b: r.texto, k: r.nome + r.texto + (r.tags ?? "") })), ...PERGUNTAS.map((p) => ({ h: "/perguntas", a: p.q, b: "Pergunta frequente", k: p.q + p.r })), ...GLOSSARIO.map(([a, b]) => ({ h: "/glossario", a, b, k: a + b }))];
    return base.filter((x) => t.split(/\s+/).every((p) => limpo(x.k).includes(p))).slice(0, 7);
  }, [q]);
  return (
    <>
      <header className={`topo ${rolou ? "rolou" : ""}`}><div className="in">
        <Link href="/" className="marca" aria-label="Acesso a Medicamentos, início"><Marca />Acesso a Medicamentos</Link>
        <form className="busca" role="search" onSubmit={(e) => { e.preventDefault(); if (achados[i]) ir.push(achados[i].h); }}>
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="9" cy="9" r="6.5" /><path d="m14 14 5 5" /></svg>
          <input value={q} onChange={(e) => { setQ(e.target.value); setI(0); }} onKeyDown={(e) => { if (e.key === "Escape") setQ(""); if (e.key === "ArrowDown") { e.preventDefault(); setI((n) => Math.min(n + 1, achados.length - 1)); } if (e.key === "ArrowUp") { e.preventDefault(); setI((n) => Math.max(n - 1, 0)); } }} placeholder="Buscar no site" aria-label="Buscar no site" />
          {q.trim().length > 1 && <ul className="achados">{achados.length ? achados.map((x, n) => <li key={x.a}><Link href={x.h} className={n === i ? "on" : ""}>{x.a}<small>{x.b}</small></Link></li>) : <li style={{ padding: 14 }}>Nada encontrado para “{q}”.</li>}</ul>}
        </form>
        <nav className="nav" aria-label="Principal">{NAV.map(([h, n]) => <Link key={h} href={h} aria-current={cam === h ? "page" : undefined}>{n}</Link>)}</nav>
        <button className="menu" aria-expanded={aberto} aria-label={aberto ? "Fechar menu" : "Abrir menu"} onClick={() => setA(!aberto)}><svg viewBox="0 0 28 28" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">{aberto ? <path d="m6 6 16 16M22 6 6 22" /> : <path d="M3 8h22M3 14h22M9 20h16" />}</svg></button>
      </div></header>
      {aberto && <nav className="gaveta" aria-label="Todas as páginas">{ROTAS.map((r) => <Link key={r.href} href={r.href}>{r.nome}</Link>)}</nav>}
    </>
  );
}
