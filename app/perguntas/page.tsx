import { Cab, Final } from "@/components/blocos";
import { Faq } from "@/components/listas";
import { PERGUNTAS } from "@/lib/leis";
export const metadata = { title: "Perguntas frequentes" };
const ld = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: PERGUNTAS.map((p) => ({ "@type": "Question", name: p.q, acceptedAnswer: { "@type": "Answer", text: p.r } })) });
export default () => <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} /><Cab nome="Perguntas" titulo={<><mark>Perguntas</mark> e respostas</>} texto="As dúvidas que aparecem antes, durante e depois do pedido." /><section className="sec menta"><div className="c"><Faq /></div></section><Final t={<>Ficou alguma <mark className="f">dúvida?</mark></>} p="A orientação responde pelo seu caso, e não no geral." /></>;
