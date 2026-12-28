import { Cab } from "@/components/blocos";
import { Leis } from "@/components/listas";
export const metadata = { title: "Legislação", description: "Leis, portarias e decisões do STF sobre medicamentos, explicadas em linguagem simples e com link para o texto oficial." };
export default () => <><Cab nome="Legislação" titulo={<>A lei, sem <mark>juridiquês</mark></>} texto="O que cada norma garante e quando citá-la. O link leva sempre ao texto oficial." /><section className="sec"><div className="c"><Leis /></div></section></>;
