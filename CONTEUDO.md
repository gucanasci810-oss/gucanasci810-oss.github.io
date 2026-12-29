# Regras de conteúdo do site gustavocamargo.adv.br

## Quem é o escritório (use só estes fatos)

- Gustavo Camargo, advogado, OAB/SP 547.232. G. Camargo Sociedade Individual de Advocacia, Cotia/SP.
- Rua Ely, 25, sala 3, Parque São Jorge, Cotia/SP, CEP 06708-180. Presencial com hora marcada; online para todo o Brasil e exterior.
- WhatsApp (11) 96731-1111. E-mail gucanasci@hotmail.com.
- Bacharel em Direito pela UNIP; MBA em Direito Internacional pela EBPós; pós-graduações em Direito Tributário em andamento (Faculdade Legale). Inglês fluente; espanhol, francês e italiano intermediários.
- Escritório generalista: Família e Sucessões, Criminal, Imobiliário e Contratos, Tributário, e Internacional e Migratório. Não atua em trabalhista.
- Nunca escrever anos de experiência, número de casos, "especialista", "referência", "o melhor", depoimentos, casos reais ou resultados obtidos.

## Limites da OAB (Provimento 205/2021 e Código de Ética)

Conteúdo informativo e sóbrio. Não prometer resultado, não falar de preço, desconto ou gratuidade, não criar urgência artificial, não chamar o leitor para litigar, não comparar com outros advogados.

## Texto

- Português do Brasil, linguagem de quem explica a um cliente leigo e inteligente. Frases diretas.
- A resposta vem primeiro: `resumo` responde a pergunta principal em 2 ou 3 frases que fazem sentido sozinhas.
- Subtítulos (##) em forma de pergunta ou afirmação concreta, como a pessoa pesquisaria.
- Prazos, valores, artigos de lei e regras só entram se foram conferidos em fonte oficial nesta execução. Sem fonte, fica de fora.
- Fontes: preferir planalto.gov.br, tribunais (stf.jus.br, stj.jus.br, tjsp.jus.br), cnj.jus.br, gov.br e órgãos oficiais estrangeiros. Nunca inventar link.
- Não copiar trechos de notícias; explicar com palavras próprias.
- Evitar frases de efeito, "não é só X, é Y", travessões em série e fechos motivacionais.

## Formato dos arquivos

Páginas em `content/paginas/<slug>.md`; artigos em `content/artigos/<slug>.md`. Só Markdown simples (##, ###, listas, tabelas, links). Não repetir o h1 no corpo nem pôr FAQ ou fontes no corpo: eles saem do cabeçalho.

```yaml
---
slug: divorcio-exemplo          # igual ao nome do arquivo
title: Título para o Google, até 60 caracteres
h1: Título visível da página
description: Até 155 caracteres.
area: familia                   # familia | criminal | imobiliario | tributario | internacional
resumo: Resposta direta em 2 ou 3 frases.
date: 2026-12-28                # só artigos
updated: 2026-12-28
faq:
  - p: Pergunta?
    r: Resposta curta e completa.
fontes:
  - nome: Código Civil (Lei 10.406/2002)
    url: https://...
---
```

Datas entre aspas não são necessárias. Se um texto do cabeçalho tiver dois-pontos, coloque-o entre aspas.
