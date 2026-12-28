import Link from "next/link";
import { Ap } from "@/components/ui";
import { Capa, Ic, Tracos } from "@/components/arte";
import { Final, Perguntas } from "@/components/blocos";
import { FP_SITUACOES, PERGUNTAS } from "@/lib/leis";
const CORES = ["#17dcbb", "#ffc82c", "#ff9416", "#c9f5ec"];
const Check = () => <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true"><path d="m2 9 4 4 8-10" /></svg>;
export default function Home() {
  return <>
    <section className="capa grade"><div className="c in">
      <Ap className="tx"><h1>Pediu, negaram, <mark>resolva.</mark></h1><p className="lead">O caminho até o seu remédio, pelo SUS, pelo Farmácia Popular ou pelo plano. Diga o que aconteceu e veja o próximo passo.</p>
        <div className="ac"><Link className="b" href="/cidadao">Descobrir meu caminho</Link><Link className="b v" href="/documentos">Gerar um documento</Link></div>
        <ul className="ok"><li><Check />Sem cadastro</li><li><Check />Nada sai do seu aparelho</li></ul></Ap>
      <div className="arte"><Capa />
        <div className="balao" style={{ left: "-9%", top: "40%", animationDelay: ".3s" }}>O posto disse que não tem.</div>
        <div className="balao d" style={{ left: "2%", top: "51%", animationDelay: ".8s" }}>Peça a negativa por escrito.</div>
        <div className="cart" style={{ right: "-3%", top: "12%" }}><small>Farmácia Popular</small><svg viewBox="0 0 120 66" width="120" style={{ margin: "10px auto 0" }} aria-hidden="true"><path d="M12 60a48 48 0 0 1 96 0" fill="none" stroke="#17dcbb" strokeWidth="17" /></svg><b style={{ marginTop: -26 }}>100%</b><small style={{ fontFamily: "var(--c)", fontStyle: "normal", fontWeight: 600, textTransform: "none" }}>do elenco gratuito</small></div>
      </div>
    </div></section>
    <section className="orgs"><div className="c"><p>As regras e os contatos vêm direto dos órgãos oficiais</p><ul>{[["Ministério da Saúde", "ceaf"], ["Anvisa", "anvisa"], ["ANS", "ans"], ["CNJ", "cnj"], ["Conitec", "pcdt"], ["CMED", "cmed"]].map(([n]) => <li key={n}><Link href="/sobre#fontes">{n}</Link></li>)}</ul></div></section>
    <section className="sec"><div className="c">
      <Ap className="centro"><h2>Uma conversa simples até o seu <mark>remédio</mark></h2><p className="lead">Você responde seis perguntas curtas. O site monta o roteiro com os passos, os papéis e os prazos do seu caso.</p></Ap>
      <div className="g2 mt">
        <Ap className="cx chat"><Tracos /><div className="fone"><header>Orientação<small>exemplo de caminho</small></header><ol><li>O que aconteceu?</li><li className="e">O remédio está em falta no posto</li><li>Você tem receita?</li><li className="e">Tenho, do SUS</li><li>Peça a previsão por escrito e registre no 136. O protocolo prova que você tentou.</li></ol></div></Ap>
        <div style={{ display: "grid", gap: 26 }}>
          <Ap className="cx"><div className="dupla"><div><span className="num">5 dias</span><p>úteis para o plano responder à ANS sobre cobertura</p></div><div><span className="num">90 dias</span><p>para entregar o LME depois de preenchido</p></div></div></Ap>
          <Ap className="cx"><h3>A recusa de boca não vale como prova.</h3><p>Todo caminho sério começa com um papel: o pedido protocolado, a negativa com motivo ou o número da ouvidoria. Por isso o site gera os documentos já no formato certo.</p><p><Link href="/documentos" style={{ fontWeight: 700, color: "#111" }}>Ver os cinco modelos</Link></p></Ap>
        </div>
      </div>
      <Ap className="nums mt"><div><span className="num">105</span><p>condições clínicas atendidas pelo componente especializado do SUS</p></div><div><span className="num">181</span><p>fármacos no elenco, em 338 apresentações</p></div><div><span className="num">27</span><p>unidades da federação com links conferidos de saúde, Defensoria e Ministério Público</p></div></Ap>
    </div></section>
    <section className="sec ama grade" style={{ overflow: "hidden" }}><div className="c">
      <div className="g2" style={{ alignItems: "center" }}><Ap><h2>Três portas <mark className="f">gratuitas</mark> antes de pagar</h2><p className="lead">Muita gente compra o que poderia retirar. Confira as três antes de abrir a carteira.</p><p style={{ marginTop: 34 }}><Link className="b" href="/farmacia-popular">Ver o Farmácia Popular</Link></p></Ap>
        <Ap className="painel"><h3 style={{ marginBottom: 12 }}>Onde cada remédio sai</h3>{[["Pressão, diabetes, asma", "Posto ou Farmácia Popular"], ["Artrite reumatoide, esclerose múltipla", "Farmácia do estado, com LME"], ["Tuberculose, hanseníase", "Unidade de saúde"], ["Câncer", "Hospital habilitado em oncologia"], ["Remédio fora da lista", "Pedido por escrito e Defensoria"]].map(([a, b]) => <div className="linha" key={a}><span>{a}</span><b>{b}</b></div>)}</Ap></div>
      <Ap className="passos" ><div className="p3"><b>01</b><h3>Farmácia do posto, com a lista da sua cidade</h3></div><div className="p3"><b>02</b><h3>Farmácia Popular, na rede particular credenciada</h3></div><div className="p3"><b>03</b><h3>Farmácia do estado, para doenças com protocolo</h3></div></Ap>
    </div></section>
    <section className="sec" style={{ paddingBottom: 40 }}><Ap className="centro"><h2 style={{ marginBottom: 44 }}>O que o Farmácia Popular cobre</h2></Ap><div className="rolo"><div>{[0, 1].flatMap((k) => FP_SITUACOES.map((s, i) => <span key={s + k} aria-hidden={k === 1} style={{ background: CORES[i % 4] }}>{s}</span>))}</div></div></section>
    <section className="sec"><div className="c"><Ap className="centro"><h2>Três ferramentas para o caso <mark>andar</mark></h2></Ap><div className="g3 mt">
      {([["papel", "/documentos", "Documentos prontos", "Pedido, negativa, ouvidoria, plano e roteiro de laudo. Preencha, copie ou imprima."], ["tempo", "/prazos", "Prazos no calendário", "Informe a data e saiba quando renovar ou cobrar. Leve para a sua agenda."], ["balanca", "/calculadora", "Quem julga e quem paga", "Do registro ao custo anual, a regra do Supremo em quatro cliques."]] as const).map(([i, h, t, p]) => <Ap key={h}><Link href={h} className="cx centro" style={{ display: "block", height: "100%" }}><span style={{ display: "inline-block" }}><Ic n={i} /></span><h3>{t}</h3><p>{p}</p></Link></Ap>)}
    </div></div></section>
    <section className="sec grade" style={{ background: "var(--verde)", color: "#fff" }}><div className="c"><Ap className="aviso"><Ic n="escudo" /><div><h2>Ninguém do governo cobra para liberar remédio.</h2><p>Farmácia Popular, SUS, Defensoria, Ministério Público e ouvidoria são gratuitos. Desconfie de quem pede Pix, senha do gov.br ou foto do cartão para “agilizar” um pedido.</p><p><Link className="b" href="/orgaos">Ver os canais oficiais</Link></p></div></Ap></div></section>
    <section className="sec menta"><div className="c centro"><Ap><h2><mark>Perguntas</mark> e respostas</h2></Ap><Perguntas itens={[0, 1, 3, 9, 12].map((i) => PERGUNTAS[i])} /><p style={{ marginTop: 30 }}><Link className="b v" href="/perguntas">Ver todas</Link></p></div></section>
    <section className="sec"><div className="c centro"><h2 style={{ fontSize: 34 }}>Quer falar com alguém agora?</h2><div className="fala">
      {[["136", "Ouvidoria do SUS, 136", "Segunda a sexta, 8h às 20h. Sábado, 8h às 18h"], ["08007019656", "Disque ANS, 0800 701 9656", "Segunda a sexta, 8h às 20h"], ["08006429782", "Anvisa, 0800 642 9782", "Segunda a sexta, 7h30 às 19h30"]].map(([t, n, h]) => <a key={t} href={`tel:${t}`}><i><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 2.5 10 6.8 7.9 9.9a14 14 0 0 0 6.2 6.2l3.1-2.1 4.3 3.4c.4 2.6-1.6 4.4-4 4.1C9.700 20.800 3.200 14.300 2.500 6.500c-.3-2.4 1.500-4.400 4.100-4Z" /></svg></i><span><b>{n}</b><small>{h}</small></span></a>)}
    </div></div></section>
    <Final t={<>Seu tratamento não pode <mark className="f">esperar</mark></>} p="Seis perguntas, um roteiro. Leva cerca de dois minutos." />
  </>;
}
