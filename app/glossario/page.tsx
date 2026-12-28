import { Cab } from "@/components/blocos";
import { Glossario } from "@/components/listas";
export const metadata = { title: "Glossário", description: "LME, PCDT, Conitec, PMC, NIP e outras siglas da saúde em uma frase." };
export default () => <><Cab nome="Glossário" titulo={<>Sigla por <mark>sigla</mark></>} texto="O que cada termo quer dizer quando aparece no balcão, no laudo ou no processo." /><section className="sec"><div className="c"><Glossario /></div></section></>;
