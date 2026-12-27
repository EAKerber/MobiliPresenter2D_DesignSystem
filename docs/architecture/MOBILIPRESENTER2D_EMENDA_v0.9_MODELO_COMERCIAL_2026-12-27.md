# Emenda ao Plano Diretor v0.9 — modelo comercial por campanha

## Autoridade e alcance

Complementa o Plano Diretor v0.9 (blob 59bb530b14172eb9772b9f89bb62272173f4381c), sem alterar os 125 IDs, seus critérios de homologação ou o protocolo de execução. Este trabalho entra no backlog posterior à conclusão dos 125 IDs. A emenda não autoriza implantação, publicação, alteração de dados reais ou de permissões.

## Necessidade

- Organizar coleções independentes de módulos por conjunto de apartamentos. Uma campanha identifica nome, endereço e vigência, com datas configuráveis de início e fim.
- Preservar as datas originais e indicar quando a vigência foi mantida, estendida ou reduzida, com datas efetivas correspondentes.
- Vincular revisões de módulos e preços à campanha. O preço pós-campanha e seu estado ativo devem poder seguir a vigência por padrão ou receber override explícito. A política exata de precedência e transição requer contrato e homologação.
- Prever associação futura de clientes a campanhas, mantendo a autorização por negociação e vendedor separada da identificação da campanha.

## Prova existente e limites

A conversa de referência https://chatgpt.com/c/6b2691bb-c208-83b5-9224-749db044c4cf relata quatro testes locais aprovados e 21 fontes verificadas no commit b372dedf538ee98c6370e5ca945134fdcd17d61e. O leitor V5 e o cálculo reais foram usados com adaptador e dados isolados para duas campanhas, mudança de vigência e contrato emitido imutável. O ZIP relatado tem SHA-256 B6A10B7DFAF046D25643535B438E14EECC3A2F2142822CF2FF3BCA57261471CE.

A V5 publicada real e a autorização comercial por negociação/vendedor permanecem não comprovadas. Os resultados são relatos da conversa. O pacote e a fronteira hospedada não foram revalidados nesta emenda.

## Critérios para a futura entrega

1. Reutilizar o leitor, o validador e o cálculo existentes quando seus contratos comportarem a mudança. Isolar a projeção comercial e manter dados de custo e margem fora da resposta ao vendedor.
2. Demonstrar duas campanhas com preços diferentes para a mesma revisão, mudança de vigência, ausência de vínculo rejeitada sem fallback global e override pós-campanha com estados ativo e inativo.
3. Demonstrar que a nova proposta reflete o preço vigente sem modificar o contrato já emitido.
4. Validar pela fronteira real de autorização que um vendedor não lê negociação de outro nem recebe custo ou margem. Usar apenas fixtures autorizadas e registrar as lacunas de prova.
5. Aguardar a homologação dos 125 IDs na main e a revisão de Eduardo antes de promover a integração comercial via development. Não duplicar o Configurador nem encaminhar o protótipo isolado ao CSS.

Esta emenda preserva a prova isolada como referência de planejamento. Não transforma seus resultados locais em homologação de produção.
