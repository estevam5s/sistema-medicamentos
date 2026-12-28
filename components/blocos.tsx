import Link from "next/link";
import type { ReactNode } from "react";
import { fonte, CONFERIDO } from "@/lib/fontes";
import { Marca, Voltas } from "./arte";
import { Ap } from "./ui";
export function Cab({ titulo, texto, nome }: { titulo: ReactNode; texto: string; nome: string }) {
  return <section className="cab grade"><Ap className="c"><p className="trilha"><Link href="/">Início</Link> / {nome}</p><h1>{titulo}</h1><p className="lead">{texto}</p></Ap></section>;
}
export function Fontes({ ids }: { ids: string[] }) {
  return <div className="fontes"><b>Fontes, conferidas em {CONFERIDO}</b><ul>{ids.map((i) => { const f = fonte(i); return <li key={i}><a href={f.url} target="_blank" rel="noreferrer">{f.nome}</a>, {f.de}</li>; })}</ul></div>;
}
export function Perguntas({ itens }: { itens: { q: string; r: string }[] }) {
  return <div className="pergs">{itens.map((p) => <details key={p.q}><summary>{p.q}<i aria-hidden="true" /></summary><div>{p.r}</div></details>)}</div>;
}
export function Final({ t, p, h = "/cidadao", b = "Começar a orientação" }: { t: ReactNode; p: string; h?: string; b?: string }) {
  return <section className="final grade"><Voltas /><Ap className="c"><h2 style={{ maxWidth: 820, margin: "auto" }}>{t}</h2><p>{p}</p><Link className="b" href={h}>{b}</Link></Ap></section>;
}
const cols: [string, string][][] = [
  [["/cidadao", "Orientação"], ["/documentos", "Documentos"], ["/prazos", "Prazos"], ["/calculadora", "Competência"]],
  [["/farmacia-popular", "Farmácia Popular"], ["/caminhos-no-sus", "Caminhos no SUS"], ["/quando-negam", "Quando negam"], ["/plano-de-saude", "Plano de saúde"], ["/precos", "Preços"]],
  [["/orgaos", "Órgãos"], ["/legislacao", "Legislação"], ["/promotor", "Ministério Público"], ["/defensoria", "Defensoria"]],
  [["/perguntas", "Perguntas"], ["/glossario", "Glossário"], ["/sobre", "Sobre e fontes"], ["/privacidade", "Privacidade"], ["/termos", "Termos de uso"]],
];
export function Rodape() {
  return <footer className="rod"><div className="c"><div className="cols"><div><Link href="/" className="marca" style={{ fontSize: 19, gap: 12 }}><Marca />Acesso a Medicamentos</Link><p>Projeto acadêmico, sem vínculo com o governo. Orientação geral, que não substitui médico nem advogado.</p></div>{cols.map((c, i) => <ul key={i}>{c.map(([h, n]) => <li key={h}><Link href={h}>{n}</Link></li>)}</ul>)}</div><div className="fim"><span>Laboratório de Transformação Digital, Estácio Florianópolis</span><span>Emergência: 192. Saúde: 136. Defensoria: 129 em vários estados.</span></div></div></footer>;
}
