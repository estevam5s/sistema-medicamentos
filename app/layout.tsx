import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Topo } from "@/components/topo";
import { Rodape } from "@/components/blocos";
import Abertura from "@/components/abertura"; import ChatSistema from "@/components/chat-sistema";
export const SITE = "https://medicamentos.ltdestacio.com.br";
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Acesso a Medicamentos: o caminho até o seu remédio", template: "%s | Acesso a Medicamentos" },
  description: "Descubra como conseguir seu remédio pelo SUS, pelo Farmácia Popular ou pelo plano. Passo a passo, documentos prontos, prazos e contatos oficiais por estado.",
  openGraph: { type: "website", locale: "pt_BR", siteName: "Acesso a Medicamentos", images: ["/og.png"] },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};
export const viewport: Viewport = { themeColor: "#00584a" };
export default function L({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body><Abertura /><ChatSistema /><script src="/topo.js" defer /><a className="pula" href="#conteudo">Ir para o conteúdo</a><Topo /><main id="conteudo">{children}</main><Rodape /></body></html>;
}
