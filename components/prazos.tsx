"use client";
import { useState } from "react";
const dia = 864e5; const mais = (d: Date, n: number) => new Date(d.getTime() + n * dia);
const meses = (d: Date, n: number) => { const x = new Date(d); const o = x.getDate(); x.setMonth(x.getMonth() + n); if (x.getDate() < o) x.setDate(0); return x; };
export const uteis = (d: Date, n: number) => { let x = d; while (n > 0) { x = mais(x, 1); if (x.getDay() % 6) n--; } return x; };
const T = {
  lme: { nome: "Entrega do LME", pergunta: "Data em que o médico preencheu o LME", itens: (d: Date) => [["Entregar na farmácia do estado até", mais(d, 90)], ["Marcar a consulta de renovação", meses(d, 5)], ["Fim provável dos seis meses de cobertura", meses(d, 6)]] },
  ouv: { nome: "Ouvidoria do SUS", pergunta: "Data em que você registrou", itens: (d: Date) => [["Resposta esperada até", mais(d, 30)], ["Se prorrogarem, até", mais(d, 60)]] },
  cob: { nome: "ANS, cobertura", pergunta: "Data da reclamação na ANS", itens: (d: Date) => [["Resposta da operadora até", uteis(d, 5)], ["Resposta da operadora à ANS até", uteis(d, 10)]] },
  con: { nome: "ANS, outros assuntos", pergunta: "Data da reclamação na ANS", itens: (d: Date) => [["Resposta da operadora até", uteis(d, 10)]] },
  abs: { nome: "Autorização de absorventes", pergunta: "Data em que emitiu no Meu SUS Digital", itens: (d: Date) => [["A autorização vale até", mais(d, 180)]] },
} satisfies Record<string, { nome: string; pergunta: string; itens: (d: Date) => [string, Date][] | (string | Date)[][] }>;
const f = (d: Date) => d.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const ics = (d: Date) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
export function Prazos() {
  const [t, setT] = useState<keyof typeof T>("lme"); const [s, setS] = useState("");
  const d = s ? new Date(s + "T12:00:00") : null; const ok = d && !isNaN(+d) && d.getFullYear() > 2000; const itens = ok ? (T[t].itens(d) as [string, Date][]) : []; const agora = new Date();
  const agenda = () => {
    const c = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Acesso a Medicamentos//PT-BR", ...itens.flatMap(([n, x], i) => ["BEGIN:VEVENT", `UID:${t}-${i}-${ics(x)}@acesso-a-medicamentos`, `DTSTAMP:${ics(new Date())}T120000Z`, `DTSTART;VALUE=DATE:${ics(x)}`, `DTEND;VALUE=DATE:${ics(mais(x, 1))}`, `SUMMARY:${n.replace(/ até$/, "")} (${T[t].nome})`, "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Prazo", "TRIGGER:-P3D", "END:VALARM", "END:VEVENT"]), "END:VCALENDAR"].join("\r\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([c], { type: "text/calendar" })); a.download = "prazos.ics"; a.click(); URL.revokeObjectURL(a.href);
  };
  return <><div className="ops" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))" }}>{(Object.keys(T) as (keyof typeof T)[]).map((k) => <button className="op" key={k} aria-pressed={k === t} onClick={() => setT(k)}><b>{T[k].nome}</b></button>)}</div>
    <div className="g2 mt" style={{ alignItems: "start" }}><label className="cp"><span>{T[t].pergunta}</span><input className="i" type="date" value={s} onChange={(e) => setS(e.target.value)} /><small>Os dias úteis descontam sábado e domingo. Feriados não entram na conta: some um dia para cada um.</small></label>
      <div className="cx" aria-live="polite">{ok ? <>{itens.map(([n, x]) => { const q = Math.ceil((x.getTime() - agora.getTime()) / dia); return <div className="linha" key={n}><span>{n}</span><b>{f(x)}<br /><span style={{ fontWeight: 400 }}>{q > 1 ? `faltam ${q} dias` : q === 1 ? "amanhã" : q === 0 ? "hoje" : `passou há ${-q} dias`}</span></b></div>; })}<p style={{ marginTop: 22 }}><button className="b" onClick={agenda}>Levar para a agenda</button></p></> : <><h3>Escolha a data</h3><p>As datas aparecem aqui, com um arquivo que abre no calendário do celular e avisa três dias antes.</p></>}</div></div></>;
}
