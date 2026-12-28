import { Cab } from "@/components/blocos";
import { Documentos } from "@/components/documentos";
export const metadata = { title: "Documentos prontos", description: "Cinco modelos para pedir remédio, exigir a negativa, reclamar na ouvidoria, contestar o plano e orientar o laudo." };
export default () => <><Cab nome="Documentos" titulo={<>Escreva uma vez, <mark>protocole</mark></>} texto="Escolha o modelo e preencha os campos. O texto se completa na folha. O que você escreve fica só neste aparelho." /><section className="sec menta"><div className="c"><Documentos /></div></section></>;
