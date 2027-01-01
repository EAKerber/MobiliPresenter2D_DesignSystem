# Execução do Plano Diretor 1.0

## Referência e escopo

O plano canônico está em `MOBILIPRESENTER2D_PLANO_DIRETOR_v1.0.md`, blob `fcbbd24572279ecf558cd86c25a385dec3005514`. A linha 0.9 e suas emendas permanecem preservadas. A solicitação de execução integral autoriza os recortes técnicos descritos no plano. Decisões de produto ainda abertas seguem a seção 10 e exigem registro de motivo, impacto, testes e decisão.

## Lote inicial do Produto

O candidato da PR #1700 parte de `development` em `9e046a7644a1dacdee844f402ef6d03167496b1d` e de `main` em `3f79d4ffa7a85231f865fdaf3c0dc3678d82af7f`. O registro detalhado dos 79 IDs, os consumidores, as provas locais e os limites estão no Produto, em `docs/architecture/plan-v1.0-execution-register.json`, `v10-local-delivery.md` e `v10-source-component-review.md`.

O lote introduz contexto de campanha versionado, adaptação dos contratos V5, segunda cena sintética local, navegação administrativa e fluxo comercial com autorização no servidor, revisões e contratos imutáveis. A segunda cena permanece local. A validação hospedada autenticada e as provas de proteção permanecem pendentes.

## Fontes e verificações

O plano canônico e a cópia local foram comparados após normalização de finais de linha. A identidade dos bytes na Library e parte dos anexos originais ainda precisam ser confirmadas. As referências locais ao protótipo v3 e ao schema v2 são descritas no registro do Produto. Não foram assumidas como autoridade de permissões ou de persistência.

Os testes locais incluem contratos de domínio e acesso, inventários, navegação e administração em Chromium, zoom e fontes ampliadas. A validação de Identity, Blobs e concorrência hospedada exige evidência separada. Os checks do SHA final e a integração em `development` devem ser registrados após sua conclusão.

## Operação

Em 01/01/2027 o painel da equipe mostrava 0 de 300 minutos no novo ciclo, com atualização horária. O período anterior registrou 444 minutos. Reconsultar antes de novos lotes hospedados, reservar margem e agrupar alterações. A promoção para `main` exige revisão do diff e dos efeitos de publicação.

## Decisões registradas

O endereço pertence ao empreendimento e a inclusão de unidades é manual e explícita. A comissão usa o valor líquido após desconto. Contratos têm texto aprovado manualmente e são imprimíveis. Assinatura fica para uma etapa futura.

Na consulta das 16h21 UTC o painel mostrava 1 de 300 minutos e nenhum build simultâneo, com atualização horária. A prévia do SHA `0ff132c1247a95278f0c0a634c2a9b6893f52f21` ficou pronta em 20 segundos no deploy `6b37d37a5a7d7d8d823709ff`. A atestação hospedada confirmou duas campanhas sintéticas, sem criar identidades. O tempo do deploy não equivale à cobrança da equipe.

Os 31 workflows passaram no SHA da PR #1700. A seleção pública e o Viewer foram conferidos na prévia exata. O squash integrou o lote a `development` em `53bbc45d62d9a8aaa6c5341cb35c23a5af896e2e`. A árvore integrada é idêntica à árvore verificada. O título do squash contém `[skip netlify]` para evitar um build de branch redundante. A branch temporária foi removida após verificar proteção, ausência de PR aberta e igualdade da árvore. O registro não afirma publicação em produção.

A promoção seletiva para `main` apresentou 19 conflitos na simulação local. A diferença inclui rotas, fontes de páginas e gates históricos. A preparação deve reconciliar esses pontos e preservar as alterações próprias de `main`. A publicação de novas fronteiras de acesso e comerciais requer revisão específica de risco.

## Reconciliação incremental — 2027-01-01

O Produto está em `development@35ac6699402cca93690e05d80f032ca6e220c58f` e `main@3f79d4ffa7a85231f865fdaf3c0dc3678d82af7f`. O registro do Produto detalha os 79 IDs e suas limitações. A simulação histórica de 19 conflitos acima descreve uma base anterior. A promoção atual exige revisão do diff efetivo.

A decisão de produto permite endereço completo após aprovação explícita de divulgação. A divulgação pública termina ao encerrar a campanha, considerando alterações de vigência. A vigência dos preços posteriores permanece independente. A autorização é específica à campanha e coleção/revisão. A projeção de preços exige aprovação adicional.

A PR #1717 foi integrada em `development` com a matriz de capacidades de cena, paginação de acessos e contrato de consulta comercial autorizada. Os checks dessa PR passaram. A candidata #1703 para `main` permanece em revisão, com limites de validação autenticada registrados no Produto. Os testes locais e os checks de prévia não comprovam a validação autenticada de produção.

Esta atualização registra a execução observada e não altera runtime, tokens ou permissões. Reconsultar refs e publicação antes de nova promoção.
