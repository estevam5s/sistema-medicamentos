<div align="center">
<img src="app/icon.svg" width="96" alt="Logo: cápsula sobre fundo preto" />

# Acesso a Medicamentos

**O caminho até o seu remédio, pelo SUS, pelo Farmácia Popular ou pelo plano.**

🔗 [sistema-medicamentos-sigma.vercel.app](https://sistema-medicamentos-sigma.vercel.app)
</div>

## O que faz

A pessoa conta o que aconteceu e recebe um roteiro com passos, documentos, prazos, base legal e os links oficiais do estado dela. Não há cadastro, servidor de dados nem inteligência artificial: as respostas vêm de regras escritas em `lib/` e ficam só no navegador.

| Página | Para quê |
|---|---|
| `/cidadao` | orientação em seis perguntas, para oito situações |
| `/documentos` | cinco modelos preenchíveis, com impressão e cópia |
| `/prazos` | LME, ouvidoria, ANS e absorventes, com arquivo de agenda |
| `/calculadora` | competência e custeio pelo Tema 1234 do STF |
| `/farmacia-popular`, `/caminhos-no-sus`, `/quando-negam`, `/plano-de-saude`, `/precos` | guias |
| `/orgaos` | telefones nacionais e 81 links dos 26 estados e do DF |
| `/legislacao`, `/glossario`, `/perguntas` | consulta, com busca |
| `/promotor`, `/defensoria` | roteiros e listas de conferência |

## Rodar

```bash
npm install
npm run dev
```

Next.js 16, React 19 e CSS puro. Não precisa de variável de ambiente.

## Manter em dia

As fontes estão em `lib/fontes.ts`, com a data da última conferência. Mudou uma regra: altere o arquivo de `lib/`, troque a data `CONFERIDO` e confira os links. O salário mínimo da calculadora fica em `lib/competencia.ts`.

## Pessoas

Veja [AUTORES.md](AUTORES.md). Projeto do Laboratório de Transformação Digital da Estácio Florianópolis. Sem vínculo com órgãos públicos.
