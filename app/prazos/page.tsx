import { Cab, Fontes } from "@/components/blocos";
import { Prazos } from "@/components/prazos";
export const metadata = { title: "Calculadora de prazos", description: "Saiba até quando entregar o LME, cobrar a ouvidoria e esperar a resposta do plano." };
export default () => <><Cab nome="Prazos" titulo={<>Data certa evita <mark>recomeço</mark></>} texto="Laudo vencido devolve o pedido inteiro. Informe a data e veja quando agir." /><section className="sec"><div className="c"><Prazos /><p className="nota">O estado pode ter regra própria de renovação. Confirme na farmácia onde você retira.</p><Fontes ids={["ceaf", "l13460", "ans", "fp"]} /></div></section></>;
