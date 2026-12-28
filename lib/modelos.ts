export type Campo = { id: string; nome: string; dica?: string; longo?: boolean };
export type Modelo = { id: string; nome: string; para: string; quando: string; campos: string[]; corpo: (v: Record<string, string>) => string };
export const CAMPOS: Record<string, Campo> = {
  nome: { id: "nome", nome: "Seu nome completo" },
  cpf: { id: "cpf", nome: "CPF", dica: "Pode deixar em branco e escrever à mão" },
  cidade: { id: "cidade", nome: "Cidade e estado", dica: "Florianópolis, SC" },
  contato: { id: "contato", nome: "Telefone ou e-mail para resposta" },
  remedio: { id: "remedio", nome: "Remédio", dica: "Princípio ativo e dose" },
  doenca: { id: "doenca", nome: "Doença ou CID" },
  medico: { id: "medico", nome: "Médico e CRM" },
  unidade: { id: "unidade", nome: "Unidade ou farmácia procurada" },
  datas: { id: "datas", nome: "Datas em que procurou", dica: "10/12, 17/12 e 22/12" },
  operadora: { id: "operadora", nome: "Operadora do plano" },
  protocolo: { id: "protocolo", nome: "Número do protocolo" },
  motivo: { id: "motivo", nome: "Conte o que aconteceu", longo: true },
};
const v0 = (v: Record<string, string>, k: string, alt = "____________________") => (v[k] || "").trim() || alt;
const hoje = () => new Date().toLocaleDateString("pt-BR", { day: "numeric", month: "long", year: "numeric" });
const fim = (v: Record<string, string>) => `Peço resposta por escrito para: ${v0(v, "contato")}.\n\n${v0(v, "cidade")}, ${hoje()}.\n\n\n________________________________________\n${v0(v, "nome")}`;
export const MODELOS: Modelo[] = [
  { id: "pedido", nome: "Pedido de fornecimento", para: "Secretaria de Saúde", quando: "Para começar com prova. Entregue duas vias e fique com uma carimbada.", campos: ["nome", "cpf", "cidade", "contato", "remedio", "doenca", "medico", "motivo"],
    corpo: (v) => `À Secretaria de Saúde\n\nAssunto: pedido de fornecimento de medicamento\n\nEu, ${v0(v, "nome")}, CPF ${v0(v, "cpf")}, morador(a) de ${v0(v, "cidade")}, peço o fornecimento de ${v0(v, "remedio")}, receitado por ${v0(v, "medico")} para tratamento de ${v0(v, "doenca")}.\n\n${v0(v, "motivo", "O tratamento foi indicado conforme receita e laudo anexos.")}\n\nO pedido se apoia no artigo 196 da Constituição e nos artigos 19-M a 19-P da Lei 8.080/1990.\n\nSe a resposta for negativa, peço que venha por escrito, com o motivo e a indicação do medicamento substituto disponível na rede pública.\n\nAnexos: cópia do documento, do Cartão Nacional de Saúde, da receita, do laudo e dos exames.\n\n${fim(v)}` },
  { id: "negativa", nome: "Pedido de negativa por escrito", para: "Unidade ou farmácia pública", quando: "Quando disseram não de boca. Sem papel, o caso não anda.", campos: ["nome", "cpf", "cidade", "contato", "remedio", "unidade", "datas"],
    corpo: (v) => `À direção de ${v0(v, "unidade")}\n\nAssunto: resposta por escrito sobre medicamento\n\nEu, ${v0(v, "nome")}, CPF ${v0(v, "cpf")}, procurei esta unidade em ${v0(v, "datas")} para retirar ${v0(v, "remedio")} e fui informado(a), apenas verbalmente, de que não haveria fornecimento.\n\nPeço que a resposta seja dada por escrito, com:\n\n1. o motivo da recusa;\n2. a informação sobre o medicamento constar ou não na Rename, na lista estadual ou na municipal;\n3. o substituto disponível, se houver;\n4. a previsão de chegada, se for falta de estoque.\n\n${fim(v)}` },
  { id: "falta", nome: "Reclamação por falta de remédio", para: "Ouvidoria do SUS (136 ou Fala.BR)", quando: "Quando o remédio é da lista e não chega. O texto cabe no formulário da ouvidoria.", campos: ["nome", "cidade", "contato", "remedio", "unidade", "datas", "motivo"],
    corpo: (v) => `Assunto: falta de medicamento da rede pública\n\nUso ${v0(v, "remedio")} de forma contínua e não consigo retirar em ${v0(v, "unidade")}, em ${v0(v, "cidade")}. Procurei nas seguintes datas: ${v0(v, "datas")}.\n\n${v0(v, "motivo", "A interrupção prejudica o tratamento.")}\n\nPeço que informem o motivo da falta, a data prevista de reposição e onde posso retirar o medicamento enquanto isso.\n\nLembro que a Lei 13.460/2017 dá 30 dias para a resposta, prorrogáveis uma única vez.\n\n${fim(v)}` },
  { id: "plano", nome: "Contestação de recusa do plano", para: "Operadora e ANS", quando: "Depois da recusa e antes de reclamar na ANS.", campos: ["nome", "cpf", "cidade", "contato", "operadora", "protocolo", "remedio", "doenca", "medico", "motivo"],
    corpo: (v) => `À ${v0(v, "operadora")}\n\nAssunto: contestação da recusa de cobertura, protocolo ${v0(v, "protocolo")}\n\nEu, ${v0(v, "nome")}, CPF ${v0(v, "cpf")}, beneficiário(a) deste plano, contesto a recusa de cobertura de ${v0(v, "remedio")}, receitado por ${v0(v, "medico")} para ${v0(v, "doenca")}.\n\n${v0(v, "motivo", "O laudo anexo explica a necessidade do tratamento e por que não há alternativa adequada.")}\n\nPeço:\n\n1. a revisão da recusa;\n2. a resposta por escrito, com a cláusula do contrato ou a norma aplicada;\n3. a indicação do tratamento coberto que a operadora considera equivalente.\n\nSem solução, registrarei a reclamação na Agência Nacional de Saúde Suplementar.\n\n${fim(v)}` },
  { id: "laudo", nome: "Roteiro para o laudo médico", para: "Leve ao seu médico", quando: "O laudo decide o caso. Este roteiro traz o que os órgãos e o juiz procuram.", campos: ["nome", "remedio", "doenca", "medico"],
    corpo: (v) => `Roteiro para laudo médico\n\nPaciente: ${v0(v, "nome")}\nMédico(a): ${v0(v, "medico")}\n\nO laudo costuma ser aceito quando responde a estes pontos:\n\n1. Doença e CID: ${v0(v, "doenca")}.\n2. Medicamento pelo princípio ativo, dose, frequência e duração: ${v0(v, "remedio")}.\n3. Tratamentos do SUS já usados, um a um, com dose, tempo de uso e resultado.\n4. Por que os substitutos disponíveis não servem para este paciente.\n5. O que acontece se o tratamento atrasar ou não acontecer.\n6. Estudos que sustentam a escolha: ensaio clínico randomizado, revisão sistemática ou meta-análise.\n7. Número do registro do medicamento na Anvisa e se o uso está na bula.\n8. Data, assinatura e CRM legíveis.` },
];
