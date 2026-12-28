export const SALARIO_2026 = 1621;
export type Entrada = { registro: boolean; lista: "nao" | "basico" | "estrategico" | "1a" | "1b" | "2" | "3" | "onco-uniao" | "onco-estado"; valor: number; salario: number };
export type Saida = { justica: string; reu: string; custo: string; porque: string; tema: string; salarios?: number };
export function competencia(e: Entrada): Saida {
  if (!e.registro) return { justica: "Justiça Federal", reu: "União", custo: "Regra geral: não se fornece", porque: "Sem registro na Anvisa vale o Tema 500. A concessão é exceção e pede demora injustificada da Anvisa, com pedido de registro no Brasil, registro em agência renomada e falta de substituto.", tema: "Tema 500" };
  const t: Record<string, Saida> = {
    basico: { justica: "Justiça Estadual", reu: "Município", custo: "Município", porque: "Componente básico: o fornecimento é do município.", tema: "Tema 1234" },
    estrategico: { justica: "Justiça Federal", reu: "União", custo: "União, em regra", porque: "Componente estratégico: compra feita pelo Ministério da Saúde.", tema: "Tema 1234" },
    "1a": { justica: "Justiça Federal", reu: "União", custo: "União", porque: "Grupo 1A do componente especializado: financiado e comprado pela União.", tema: "Tema 1234" },
    "1b": { justica: "Justiça Estadual", reu: "Estado", custo: "Estado compra, União financia", porque: "Grupo 1B do componente especializado.", tema: "Tema 1234" },
    "2": { justica: "Justiça Estadual", reu: "Estado", custo: "Estado", porque: "Grupo 2 do componente especializado.", tema: "Tema 1234" },
    "3": { justica: "Justiça Estadual", reu: "Município", custo: "Município", porque: "Grupo 3 do componente especializado.", tema: "Tema 1234" },
    "onco-uniao": { justica: "Justiça Federal", reu: "União", custo: "União", porque: "Oncológico de compra centralizada pelo Ministério da Saúde, equiparado ao grupo 1A pela Portaria GM/MS 8.477/2025.", tema: "Tema 1234" },
    "onco-estado": { justica: "Justiça Estadual", reu: "Estado", custo: "Estado", porque: "Oncológico de negociação nacional ou compra descentralizada, equiparado ao grupo 1B pela Portaria GM/MS 8.477/2025.", tema: "Tema 1234" },
  };
  if (e.lista !== "nao") return t[e.lista];
  const sm = e.valor / e.salario;
  if (sm >= 210) return { justica: "Justiça Federal", reu: "União", custo: "União paga 100%", porque: "Remédio não incorporado com custo anual de 210 salários mínimos ou mais.", tema: "Tema 1234", salarios: sm };
  if (sm >= 7) return { justica: "Justiça Estadual", reu: "Estado", custo: "Estado, com 65% devolvidos pela União", porque: "Remédio não incorporado com custo anual entre 7 e 210 salários mínimos.", tema: "Tema 1234", salarios: sm };
  return { justica: "Justiça Estadual", reu: "Estado", custo: "Estado paga tudo", porque: "Remédio não incorporado com custo anual abaixo de 7 salários mínimos.", tema: "Tema 1234", salarios: sm };
}
export const REQUISITOS = [
  ["Negativa administrativa", "Recusa por escrito, com motivo e indicação de substituto."],
  ["Ilegalidade na não incorporação", "Falta de pedido, demora da Conitec além do prazo ou ato ilegal ao recusar."],
  ["Sem substituto no SUS", "Nenhum remédio das listas e protocolos serve para o caso."],
  ["Eficácia comprovada", "Ensaio clínico randomizado, revisão sistemática ou meta-análise."],
  ["Indispensável ao tratamento", "Laudo fundamentado, com tudo que já foi usado, dose e tempo."],
  ["Falta de condição financeira", "Prova de que a pessoa não consegue pagar."],
] as const;
export const REQUISITOS_PLANO = [
  ["Receita de profissional habilitado", "Prescrição do médico ou dentista que acompanha o caso."],
  ["Sem recusa nem análise pendente na ANS", "A agência não rejeitou o tratamento nem está avaliando a inclusão."],
  ["Sem alternativa no rol", "Não há tratamento adequado entre os que o plano já cobre."],
  ["Eficácia e segurança comprovadas", "Evidência científica de alto nível, não só o laudo."],
  ["Registro na Anvisa", "Condição para remédios e produtos para a saúde."],
] as const;
