import { ESTADOS } from "./estados";

export type Situacao = "preco" | "falta" | "negado" | "especializado" | "plano" | "reacao" | "qualidade" | "importado";
export type Etapa = "inicio" | "pedido" | "negativa";
export type Caso = { remedio: string; situacao: Situacao; receita: "sus" | "particular" | "nao"; etapa: Etapa; urgencia: "normal" | "breve" | "risco"; uf: string };

export const SITUACOES: { id: Situacao; nome: string; texto: string }[] = [
  { id: "preco", nome: "Não consigo pagar", texto: "O remédio existe na farmácia, mas pesa no orçamento." },
  { id: "falta", nome: "Está em falta no posto", texto: "É da rede pública, mas não chega ou acabou." },
  { id: "negado", nome: "O SUS negou", texto: "Pedi e disseram que não fornecem." },
  { id: "especializado", nome: "É de tratamento especial", texto: "Doença rara, autoimune, transplante e outras do protocolo." },
  { id: "plano", nome: "O plano não cobre", texto: "A operadora recusou ou não respondeu." },
  { id: "reacao", nome: "Me fez mal", texto: "Tive uma reação que não esperava." },
  { id: "qualidade", nome: "Desconfio do produto", texto: "Aspecto estranho, lacre rompido, suspeita de falso." },
  { id: "importado", nome: "Não tem no Brasil", texto: "Só existe fora do país ou não tem registro." },
];

export type Passo = { titulo: string; texto: string; link?: [string, string] };
export type Plano = { titulo: string; resumo: string; passos: Passo[]; documentos: string[]; prazos: [string, string][]; base: string[]; modelo?: string };

const receitaDoc = (c: Caso) =>
  c.receita === "nao" ? "Receita médica (é o primeiro passo: marque consulta na unidade de saúde mais próxima)" : "Receita médica legível, com o nome do princípio ativo, dose e tempo de uso";

export function orientar(c: Caso): Plano {
  const e = ESTADOS.find((x) => x.uf === c.uf) ?? ESTADOS[23];
  const r = c.remedio.trim() || "o medicamento";
  const risco: Passo[] = c.urgencia === "risco"
    ? [{ titulo: "Primeiro, o atendimento", texto: "Se há risco agora, ligue 192 (SAMU) ou vá ao pronto-socorro. O acesso ao remédio se resolve depois, com a pessoa segura." }]
    : [];
  const semReceita: Passo[] = c.receita === "nao" && !["reacao", "qualidade"].includes(c.situacao)
    ? [{ titulo: "Consiga a receita", texto: "Sem ela nenhum dos caminhos abaixo anda. A unidade básica de saúde do seu bairro atende sem custo. Peça que a receita traga o princípio ativo, e não só a marca." }]
    : [];
  const defensoria: Passo = { titulo: "Procure a Defensoria Pública", texto: `Quem não pode pagar advogado é atendido de graça. Leve a negativa por escrito, o laudo e a receita. Site da defensoria de ${e.nome} no botão.`, link: ["Defensoria de " + e.uf, e.defensoria] };
  const base: Plano = { titulo: "", resumo: "", passos: [], documentos: ["Documento com foto e CPF", receitaDoc(c)], prazos: [], base: [] };

  switch (c.situacao) {
    case "preco":
      base.titulo = "Dá para buscar de graça antes de pensar em pagar";
      base.resumo = `Há três portas gratuitas para ${r}: a farmácia do posto, o Farmácia Popular e, para doenças do protocolo, o componente especializado.`;
      base.passos = [
        { titulo: "Pergunte na farmácia do posto", texto: "Os remédios da atenção básica saem na unidade de saúde ou na farmácia municipal. A lista da sua cidade se chama Remume." },
        { titulo: "Veja no Farmácia Popular", texto: "Desde 14 de fevereiro de 2025 todo o elenco do programa é gratuito, nas farmácias particulares credenciadas. Serve receita do SUS ou particular.", link: ["Como funciona", "/farmacia-popular"] },
        { titulo: "Confira se é do componente especializado", texto: "Se a doença tem protocolo clínico, o remédio pode sair pela farmácia do estado.", link: ["Ver o passo a passo", "/caminhos-no-sus"] },
        { titulo: "Se for comprar, compare com o teto", texto: "Nenhuma farmácia pode cobrar acima do preço máximo ao consumidor da CMED. Peça o genérico: tem o mesmo princípio ativo.", link: ["Entender os preços", "/precos"] },
      ];
      base.prazos = [["Farmácia Popular", "Retirada na hora, com os documentos"]];
      base.base = ["Constituição, art. 196", "Lei 8.080/1990, art. 6º", "Lei 9.787/1999 (genéricos)", "Lei 10.742/2003 (preços)"];
      break;
    case "falta":
      base.titulo = "Registre a falta e procure outra porta enquanto espera";
      base.resumo = `Quando ${r} faz parte da lista do SUS e não chega, existe um dever de fornecer. O registro por escrito é o que faz o caso andar.`;
      base.passos = [
        { titulo: "Peça a previsão por escrito", texto: "Na própria farmácia, pergunte a data prevista e peça um comprovante de que você procurou o remédio naquele dia." },
        { titulo: "Pergunte por outra unidade ou substituto", texto: "Outra farmácia da rede pode ter estoque. A troca por outro remédio só com quem receitou." },
        { titulo: "Fale com a ouvidoria", texto: "Ligue 136 ou use o Fala.BR. A ouvidoria não entrega remédio, mas registra a falta, cobra resposta e gera um protocolo.", link: ["Abrir o Fala.BR", "https://falabr.cgu.gov.br"] },
        { titulo: "Tente o Farmácia Popular", texto: "Parte dos remédios da atenção básica também está no programa.", link: ["Ver a lista de situações", "/farmacia-popular"] },
        { titulo: "Leve ao Ministério Público se a falta é de todos", texto: `Quando o problema atinge muita gente, o caso é coletivo e cabe ao Ministério Público de ${e.nome}.`, link: ["MP de " + e.uf, e.mp] },
      ];
      base.documentos.push("Comprovante ou anotação das datas em que procurou o remédio", "Protocolo da ouvidoria");
      base.prazos = [["Resposta da ouvidoria", "30 dias, prorrogáveis uma vez por mais 30"]];
      base.base = ["Lei 8.080/1990, arts. 19-M e 19-P", "Lei 13.460/2017, art. 16"];
      base.modelo = "falta";
      break;
    case "negado":
      base.titulo = c.etapa === "negativa" ? "Com a negativa em mãos, o próximo passo é a Defensoria" : "Primeiro, transforme o não em papel";
      base.resumo = `A negativa verbal não serve para nada depois. O caminho para ${r} depende de ele estar ou não na lista do SUS.`;
      base.passos = [
        ...(c.etapa === "negativa" ? [] : [{ titulo: "Faça o pedido por escrito", texto: "Entregue na secretaria de saúde e guarde a via com protocolo. O modelo está pronto na página de documentos.", link: ["Gerar o pedido", "/documentos"] as [string, string] }]),
        { titulo: "Exija a negativa com motivo", texto: "A resposta precisa dizer por que não fornece e indicar o substituto disponível. É o primeiro requisito que o juiz verifica." },
        { titulo: "Descubra se o remédio é incorporado", texto: "Se está na Rename ou no protocolo da sua doença, a discussão é só de fornecimento. Se não está, valem os seis requisitos do STF.", link: ["Consultar a Rename", "https://www.gov.br/saude/pt-br/composicao/sectics/rename"] },
        { titulo: "Peça um laudo completo", texto: "O laudo deve listar os remédios do SUS já usados, um a um, com dose e tempo, e explicar por que não servem." },
        defensoria,
      ];
      base.documentos.push("Laudo médico detalhado", "Negativa por escrito, com o motivo", "Comprovante de residência e de renda", "Exames que sustentam o laudo");
      base.prazos = [["Resposta da ouvidoria", "30 dias, prorrogáveis uma vez por mais 30"], ["Análise de um pedido de incorporação na Conitec", "Até 180 dias, prorrogáveis por 90"]];
      base.base = ["Súmulas Vinculantes 60 e 61", "STF, Tema 6 (RE 566.471)", "STF, Tema 1234 (RE 1.366.243)", "Lei 8.080/1990, arts. 19-Q e 19-R"];
      base.modelo = "pedido";
      break;
    case "especializado":
      base.titulo = "O caminho é a farmácia do estado, com o laudo próprio";
      base.resumo = `Se a doença tem protocolo clínico e ${r} está no elenco, o pedido é administrativo. Não precisa de advogado.`;
      base.passos = [
        { titulo: "Confirme o protocolo", texto: "Veja se a sua doença tem PCDT e se o remédio aparece nele para o seu caso.", link: ["Lista de protocolos", "https://www.gov.br/conitec/pt-br/assuntos/avaliacao-de-tecnologias-em-saude/protocolos-clinicos-e-diretrizes-terapeuticas"] },
        { titulo: "Saia da consulta com o LME preenchido", texto: "É o laudo oficial de solicitação. Precisa de receita e dos exames que o protocolo pede." },
        { titulo: "Entregue na farmácia de referência", texto: `Em ${e.nome} quem recebe é a secretaria estadual. Alguns estados aceitam o pedido pela internet.`, link: ["Saúde de " + e.uf, e.saude] },
        { titulo: "Acompanhe a avaliação", texto: "Um profissional confere os documentos com o protocolo. Se recusarem, leve o motivo ao médico: muitas vezes falta um exame." },
        { titulo: "Retire e renove", texto: "Anote as datas de renovação para não ficar sem remédio.", link: ["Calcular os prazos", "/prazos"] },
      ];
      base.documentos = ["LME preenchido pelo médico", receitaDoc(c), "Exames exigidos no protocolo", "Cópia do Cartão Nacional de Saúde", "Cópia do documento de identidade", "Cópia do comprovante de residência"];
      base.prazos = [["Entrega do LME", "Até 90 dias depois do preenchimento"], ["Abandono", "6 meses seguidos sem retirar interrompem o fornecimento"]];
      base.base = ["Lei 8.080/1990, arts. 19-M a 19-P", "Portaria de Consolidação GM/MS 2/2017, anexo XXVIII", "Portaria GM/MS 13/2020"];
      break;
    case "plano":
      base.titulo = "Reclame na operadora, depois na ANS";
      base.resumo = `A operadora tem prazo para responder sobre ${r}. A reclamação na ANS é gratuita e vem antes de qualquer processo.`;
      base.passos = [
        { titulo: "Peça a negativa por escrito", texto: "Ligue para a operadora, anote o número do protocolo e exija o motivo da recusa em linguagem clara." },
        { titulo: "Registre na ANS", texto: "Pelo site ou pelo 0800 701 9656, com os dados do plano e o protocolo. A reclamação segue automaticamente para a operadora.", link: ["Canais da ANS", "https://www.gov.br/ans/pt-br/canais_atendimento/canais-de-atendimento-ao-consumidor"] },
        { titulo: "Responda ao formulário da ANS", texto: "Você tem 10 dias para dizer se o problema foi resolvido. Se perder o prazo, ainda dá para responder pelo Disque ANS." },
        { titulo: "Se está fora do rol, junte provas", texto: "O STF admite cobertura fora da lista quando cinco requisitos são cumpridos ao mesmo tempo.", link: ["Ver os cinco requisitos", "/plano-de-saude"] },
        defensoria,
      ];
      base.documentos.push("Carteirinha e contrato do plano", "Protocolo e negativa da operadora", "Laudo médico com o motivo da escolha");
      base.prazos = [["Resposta sobre cobertura", "5 dias úteis depois da reclamação na ANS"], ["Outros assuntos", "10 dias úteis"], ["Sua resposta à ANS", "10 dias"]];
      base.base = ["Lei 9.656/1998, art. 10", "Lei 14.307/2022 (câncer, uso oral)", "Lei 14.454/2022", "STF, ADI 7.265"];
      base.modelo = "plano";
      break;
    case "reacao":
      base.titulo = "Procure atendimento e notifique";
      base.resumo = `Uma reação a ${r} precisa ser avaliada por um profissional e contada à Anvisa. A notificação protege outras pessoas.`;
      base.passos = [
        { titulo: "Fale com quem receitou", texto: "Não pare nem troque a dose por conta própria, a menos que a reação seja grave. Falta de ar, inchaço no rosto ou desmaio são caso de 192." },
        { titulo: "Guarde a caixa", texto: "Lote, validade e fabricante são os dados que a investigação usa." },
        { titulo: "Notifique no VigiMed", texto: "Cidadãos também podem notificar, não só profissionais de saúde.", link: ["Abrir o VigiMed", "https://www.gov.br/anvisa/pt-br/assuntos/fiscalizacao-e-monitoramento/notificacoes/vigimed"] },
      ];
      base.documentos = ["Caixa com lote e validade", "Lista dos outros remédios em uso", "Data e hora em que a reação começou"];
      base.prazos = [["Resposta da central da Anvisa", "Até 20 dias corridos, prorrogáveis por 10"]];
      base.base = ["Lei 6.360/1976", "Lei 9.782/1999 (Anvisa)"];
      break;
    case "qualidade":
      base.titulo = "Não use, guarde e denuncie";
      base.resumo = `Se algo em ${r} parece errado, a dúvida já basta para parar. A embalagem é a prova.`;
      base.passos = [
        { titulo: "Separe o produto", texto: "Deixe na embalagem original, com a nota fiscal. Fotografe o lote, a validade e o defeito." },
        { titulo: "Confira o registro", texto: "O número começa com MS e está na caixa. Se não aparece na consulta da Anvisa, é sinal de alerta.", link: ["Consultar registro", "https://www.gov.br/anvisa/pt-br/sistemas/consulta-a-registro-de-medicamentos"] },
        { titulo: "Avise o fabricante e a vigilância", texto: "O SAC do laboratório está na caixa. A denúncia vai pela Anvisa (0800 642 9782) ou pelo Fala.BR.", link: ["Abrir o Fala.BR", "https://falabr.cgu.gov.br"] },
        { titulo: "Se comprou, troque ou peça o dinheiro", texto: "Produto com defeito é assunto do Procon e do Consumidor.gov.br.", link: ["Consumidor.gov.br", "https://www.consumidor.gov.br"] },
      ];
      base.documentos = ["Embalagem com lote e validade", "Nota fiscal", "Fotos do produto"];
      base.prazos = [["Resposta da central da Anvisa", "Até 20 dias corridos, prorrogáveis por 10"]];
      base.base = ["Lei 6.360/1976", "Código de Defesa do Consumidor, art. 18"];
      break;
    case "importado":
      base.titulo = "Sem registro no Brasil, a regra é mais dura";
      base.resumo = `Se ${r} não tem registro na Anvisa, o SUS não pode fornecer, salvo exceções. A importação para uso próprio é permitida, com receita.`;
      base.passos = [
        { titulo: "Confirme se há registro", texto: "Às vezes o remédio existe aqui com outro nome. Pesquise pelo princípio ativo.", link: ["Consultar registro", "https://www.gov.br/anvisa/pt-br/sistemas/consulta-a-registro-de-medicamentos"] },
        { titulo: "Converse sobre alternativas", texto: "Pergunte ao médico se existe um tratamento registrado com o mesmo efeito." },
        { titulo: "Importe para uso próprio", texto: "A quantidade precisa ser compatível com o tratamento, na embalagem original e com receita. Pode vir na bagagem, por remessa postal ou expressa.", link: ["Manual da Anvisa", "https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/portos-aeroportos-e-fronteiras/guias-e-manuais/manual_importacao-por-pessoa-fisica-li-lpco.pdf"] },
        { titulo: "Se depender da Justiça", texto: "O Tema 500 do STF exige pedido de registro no Brasil, registro em agência renomada e falta de substituto. A ação é contra a União, na Justiça Federal.", link: ["Defensoria da União", "https://www.dpu.def.br"] },
      ];
      base.documentos.push("Laudo explicando por que não há alternativa registrada", "Prova do registro em outro país");
      base.prazos = [["Análise da Anvisa", "Varia conforme a forma de entrada no país"]];
      base.base = ["RDC Anvisa 81/2008", "Lei 8.080/1990, art. 19-T", "STF, Tema 500"];
      break;
  }
  base.passos = [...risco, ...semReceita, ...base.passos];
  if (c.urgencia === "risco" && ["negado", "falta", "especializado", "importado"].includes(c.situacao)) base.passos.splice(1, 0, { titulo: "Peça que o laudo diga a urgência", texto: "O médico deve escrever o que acontece se o remédio atrasar. Com isso a Defensoria pode pedir uma decisão provisória, antes do fim do processo." });
  return base;
}
