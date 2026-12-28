export type Fonte = { id: string; nome: string; de: string; url: string };
export const CONFERIDO = "28 de dezembro de 2026";
export const FONTES: Fonte[] = [
  { id: "fp", nome: "Programa Farmácia Popular do Brasil", de: "Ministério da Saúde", url: "https://www.gov.br/saude/farmaciapopular" },
  { id: "ceaf", nome: "Componente Especializado da Assistência Farmacêutica", de: "Ministério da Saúde", url: "https://www.gov.br/saude/pt-br/composicao/sectics/daf/ceaf" },
  { id: "rename", nome: "Relação Nacional de Medicamentos Essenciais (Rename)", de: "Ministério da Saúde", url: "https://www.gov.br/saude/pt-br/composicao/sectics/rename" },
  { id: "pcdt", nome: "Protocolos Clínicos e Diretrizes Terapêuticas", de: "Conitec", url: "https://www.gov.br/conitec/pt-br/assuntos/avaliacao-de-tecnologias-em-saude/protocolos-clinicos-e-diretrizes-terapeuticas" },
  { id: "cnj", nome: "Guia rápido de judicialização em saúde: Temas 6 e 1234", de: "Conselho Nacional de Justiça", url: "https://www.cnj.jus.br/wp-content/uploads/2025/11/guia-rapido-tema-6-e-1234-versao-reduzida.pdf" },
  { id: "natjus", nome: "e-NatJus, notas técnicas para decisões em saúde", de: "Conselho Nacional de Justiça", url: "https://www.cnj.jus.br/e-natjus/" },
  { id: "adi", nome: "Cartilha sobre a ADI 7.265: planos de saúde e o rol", de: "Fonajus e Revista Justiça & Cidadania", url: "https://portaltj.tjrj.jus.br/documents/d/guest/cartilha_adi-7265_251106_103327" },
  { id: "ans", nome: "Canais de atendimento ao consumidor e prazos da NIP", de: "Agência Nacional de Saúde Suplementar", url: "https://www.gov.br/ans/pt-br/canais_atendimento/canais-de-atendimento-ao-consumidor" },
  { id: "anvisa", nome: "Canais de atendimento da Anvisa", de: "Anvisa", url: "https://www.gov.br/anvisa/pt-br/canais_atendimento" },
  { id: "registro", nome: "Consulta a registro de medicamentos", de: "Anvisa", url: "https://www.gov.br/anvisa/pt-br/sistemas/consulta-a-registro-de-medicamentos" },
  { id: "vigimed", nome: "VigiMed, notificação de reações a medicamentos", de: "Anvisa", url: "https://www.gov.br/anvisa/pt-br/assuntos/fiscalizacao-e-monitoramento/notificacoes/vigimed" },
  { id: "cmed", nome: "Listas de preços de medicamentos", de: "CMED", url: "https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/cmed/precos" },
  { id: "cmeddenuncia", nome: "Denúncia de preço acima do teto", de: "CMED", url: "https://www.gov.br/anvisa/pt-br/assuntos/medicamentos/cmed/denuncias" },
  { id: "importacao", nome: "Manual de importação por pessoa física", de: "Anvisa", url: "https://www.gov.br/anvisa/pt-br/centraisdeconteudo/publicacoes/portos-aeroportos-e-fronteiras/guias-e-manuais/manual_importacao-por-pessoa-fisica-li-lpco.pdf" },
  { id: "ouvsus", nome: "Ouvidoria-Geral do SUS (OuvSUS)", de: "Ministério da Saúde", url: "https://www.gov.br/saude/pt-br/canais-de-atendimento/ouvsus" },
  { id: "falabr", nome: "Fala.BR, plataforma de ouvidorias", de: "Controladoria-Geral da União", url: "https://falabr.cgu.gov.br" },
  { id: "consumidor", nome: "Consumidor.gov.br", de: "Secretaria Nacional do Consumidor", url: "https://www.consumidor.gov.br" },
  { id: "dpu", nome: "Defensoria Pública da União", de: "DPU", url: "https://www.dpu.def.br" },
  { id: "l8080", nome: "Lei 8.080/1990, Lei Orgânica da Saúde", de: "Presidência da República", url: "https://www.planalto.gov.br/ccivil_03/leis/l8080.htm" },
  { id: "l12401", nome: "Lei 12.401/2011, assistência terapêutica no SUS", de: "Presidência da República", url: "https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/L12401.htm" },
  { id: "l13460", nome: "Lei 13.460/2017, defesa do usuário do serviço público", de: "Senado Federal", url: "https://legis.senado.leg.br/norma/17711251/publicacao/17711260" },
];
export const fonte = (id: string) => FONTES.find((f) => f.id === id)!;
