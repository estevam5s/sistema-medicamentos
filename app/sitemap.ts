import { ROTAS } from "@/lib/rotas";
export default () => ["/", ...ROTAS.map((r) => r.href), "/privacidade", "/termos"].map((r) => ({ url: "https://medicamentos.ltdestacio.com.br" + r, lastModified: new Date("2026-12-28") }));
