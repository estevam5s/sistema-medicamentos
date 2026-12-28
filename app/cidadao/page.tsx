import { Cab } from "@/components/blocos";
import { Orientador } from "@/components/orientador";
export const metadata = { title: "Orientação passo a passo", description: "Responda seis perguntas e veja o caminho para conseguir o seu remédio, com documentos e prazos." };
export default () => <><Cab nome="Orientação" titulo={<>Conte o que <mark>aconteceu</mark></>} texto="Suas respostas ficam neste aparelho. Se fechar a página, você continua de onde parou." /><section className="sec menta"><div className="c"><Orientador /></div></section></>;
