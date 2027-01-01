# Plano Diretor de Execução MobiliPresenter2D v1.0

## Situação e autoridade

Draft para revisão e fechamento de escopo. Abrange EAKerber/MobiliPresenter2D e EAKerber/MobiliPresenter2D_DesignSystem. Este documento reúne requisitos e critérios, não altera os repositórios e não declara implementações concluídas. Após a aprovação do escopo, este arquivo ou sua versão adotada no repositório passa a ser a referência da 1.0. Novos requisitos, mudanças de critérios e acréscimos de escopo posteriores entram como emendas à 1.0, com identificação, impacto, dependências e evidência. Correções de redação que não alterem obrigações podem ser registradas como revisão editorial.

A aprovação do plano não implica, por si só, autorização para divulgar dados, mudar permissões, contratar serviços ou executar operações destrutivas. A execução usa o fluxo de trabalho já autorizado e registra limites reais de ferramentas e ambientes.

## 1. Transição da v0.9

A v0.9 e suas emendas registradas passam a constituir a linha de base histórica, encerrada como ciclo de planejamento e reconciliação, preservando individualmente o estado e a evidência de cada obrigação. O registro do Produto no commit 9e046a7644a1dacdee844f402ef6d03167496b1d contém 125 IDs e reconciliação concluída para os 125. Nas colunas do registro constam 122 concluídos e 3 não aplicáveis localmente, 119 e 6 em development, 110 e 15 em main, 121 e 4 em validação técnica, 36 e 89 em aprovação/publicação. Não aplicável é um estado, não prova de implantação. Estes números descrevem o registro consultado, não reauditoria integral nem 125 homologações em produção.

O plano consolidado v0.9 contém a emenda operacional 5.5 e os anexos A, B e C, que preservam os IDs editoriais, reconciliações e proveniência, o Anexo D sobre operação Netlify e o Anexo E comercial. Esses elementos permanecem como histórico identificável. A emenda comercial de 27/12 complementa o plano e expressamente posiciona o trabalho comercial depois dos 125 IDs. Sua redação e a decisão de produzi-la ficam encerradas como histórico documental. Os requisitos comerciais ainda abertos são incorporados à 1.0 e não são considerados implementados. O Anexo E e demais emendas devem ser classificados na matriz de transição abaixo ao confrontar os documentos originais. Obrigações não identificadas não são apagadas pelo fechamento administrativo.

| Origem | Encerramento na 0.9 | Tratamento na 1.0 |
|---|---|---|
| 125 IDs originais | Reconciliação documental 125/125 segundo registro fixado | Preservar evidência individual e aplicabilidade. Lacuna real remanescente vira pendência herdada, sem alterar o resultado histórico |
| Emenda operacional 5.5 | Registrada no plano consolidado | Reaproveitar práticas ainda úteis, revisadas pela seção de execução |
| Anexo E e emenda comercial | Documento histórico constituído | Requisitos abertos entram nas famílias CAM, COM, ACE e PUB |
| Prova comercial isolada | Evidência de experimento, quatro testes locais relatados | Repetir provas nas fronteiras reais para concluir os respectivos IDs |
| Protótipos v3, v4 e correção de menu | Referências de design e comportamento | Reconciliar com componentes reais, sem promover mocks como implementação |
| Restrições e decisões posteriores | Mantidas com fonte e contexto | Atribuir ID existente ou acrescentar emenda após fechamento de escopo |

Fontes históricas: [registro 0.9](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/docs/architecture/plan-v0.9-execution-register.json), [plano consolidado](https://github.com/EAKerber/MobiliPresenter2D_DesignSystem/blob/7a2e1f36a571248e0b68778acce10e38fe4d760b/docs/architecture/MOBILIPRESENTER2D_PLANO_DIRETOR_CONSOLIDADO_v0.9.md), [emenda comercial](https://github.com/EAKerber/MobiliPresenter2D_DesignSystem/blob/7a2e1f36a571248e0b68778acce10e38fe4d760b/docs/architecture/MOBILIPRESENTER2D_EMENDA_v0.9_MODELO_COMERCIAL_2026-12-27.md). A emenda comercial histórica previa homologação dos 125 IDs na main e revisão de Eduardo antes da promoção. A instrução posterior de Eduardo substitui a confirmação humana genérica por revisão especial em development e decisão sobre main conforme a seção 16. A condição histórica dos 125 deve ser reconciliada com sua aplicabilidade e evidências reais, sem exigir que itens não aplicáveis sejam implantados. Bloqueios técnicos e obrigações válidas continuam respeitados.

## 2. Visão e resultado

Evoluir o Produto para várias cenas e coleções, campanhas, navegação contextual e gestão comercial, preservando a configuração técnica existente e permitindo uma segunda cena desde os primeiros lotes. O Admin deve ser organizado por finalidade, acessível a usuários não técnicos e coerente com os componentes já homologados. A venda usa as configurações e preços resolvidos pelo Produto. Os dados financeiros privados e a autorização comercial têm fronteiras próprias no servidor.

A 1.0 cobre o escopo listado neste plano. Uma capacidade pode ser entregue primeiro de forma parcial e segura, desde que exista um registro de capacidade e que o consumidor não a apresente como concluída. Isso vale especialmente para a segunda cena.

## 3. Convenções dos IDs e evidência

Os IDs da 0.9 permanecem imutáveis. Os IDs abaixo são próprios da 1.0. Os antigos MD-011 a MD-040 eram sugestões provisórias nesta conversa e não são obrigações adicionais paralelas. Sua reconciliação aparece na seção 11. Cada linha define um resultado verificável, não exige uma PR exclusiva. Unidades de trabalho podem agrupar IDs ou entregar partes de um ID.

Estados: não iniciado, em andamento, parcial, bloqueado, concluído e não aplicável com justificativa. Cada ID deve registrar responsável, repositório, commit, testes e resultado, estágio local/development/main/hospedado quando aplicável, evidência, lacuna e dependência. Um resultado local nunca se torna automaticamente prova de deploy. Um gate hospedado só é exigido onde o risco não pode ser demonstrado de modo equivalente localmente. A evidência pode ser leve e rastreável, sem manter dumps ou imagens redundantes.

## 4. Backlog 1.0

### Fundação e governança

| ID | Entrega e critério verificável | Dependência |
|---|---|---|
| GOV-01 | Congelar refs e registrar linha histórica 0.9, emendas, aplicabilidade, lacunas e fontes sem alterar seus critérios | Nenhuma |
| GOV-02 | Inventariar requisitos da emenda comercial e dos protótipos, distinguindo pedido, sugestão e mock. Fechar mapa de rastreabilidade | GOV-01 |
| GOV-03 | Registrar escopo aprovado e procedimento de emenda com ID, motivo, impacto, testes e decisão | GOV-02 |
| GOV-04 | Manter registro leve dos IDs 1.0 com evidências, estágio e bloqueios. Contar conclusões e parciais separadamente | GOV-03 |
| GOV-05 | Implementar por lotes pequenos, em development como buffer, com testes apropriados e descrição de limitações | Contínuo |
| GOV-06 | Desenvolver e revisar em paralelo quando arquivos, dados e contratos permitirem. Integrar com um responsável por alteração conflitante | Contínuo |
| GOV-07 | Melhorar o método durante cada lote, registrando custo, resultado e regressões. Adotar somente ajustes que preservem gates e reduzam trabalho redundante | Contínuo |
| GOV-08 | Mapear componentes, CSS, controladores, textos, consumidores e acessibilidade nos SHAs de destino. Atualizar as 26 áreas e identificar mocks, fontes e limites de cada protótipo | GOV-02 |
| GOV-09 | Investigar necessidade de migração, diagnosticar formatos e compatibilidade, especificar adaptação necessária e registrar evidência. Uma interface de migração só entra quando houver necessidade demonstrada | GOV-02 |

### Segunda cena e múltiplas cenas

| ID | Entrega e critério verificável | Dependência |
|---|---|---|
| SCN-01 | Identificar cena e versão, origem dos dados, assets e capacidades. A seleção usa IDs estáveis | Nenhuma |
| SCN-02 | Validar schema, referências, geometria, vínculos e máscaras necessárias. Erros apontam a origem e impedem uso inseguro | SCN-01 |
| SCN-03 | Encapsular cena, máscaras, catálogo, defaults, políticas e preços compatíveis em um contexto. Troca invalida ou recompõe estado e cache incompatíveis | SCN-01 |
| SCN-04 | Renderizar a segunda cena localmente com as interações declaradas disponíveis. Documentar funções indisponíveis | SCN-02, SCN-03 |
| SCN-05 | Tratar valores e capacidades ausentes como indisponíveis, sem inventar preço, dados ou sucesso | SCN-02, SCN-03 |
| SCN-06 | Testar regressão da primeira cena e alternância de contexto, inclusive seleções, máscaras e referências | SCN-03, SCN-04 |
| SCN-07 | Disponibilizar a segunda cena ao público ou vendedor somente com acesso, projeção e gates do uso pretendido comprovados | SCN-05, SCN-06, ACE aplicável |
| SCN-08 | Manter matriz de capacidades por cena e plano de adaptação incremental, com responsável e teste para cada lacuna | SCN-01 |
| SCN-09 | Remover ou parametrizar, por recorte, dependências fixas que bloqueiem outra cena, preservando a primeira. A regressão de cada recorte alimenta SCN-06 | SCN-01 e recorte necessário de SCN-03 |

O código consultado carrega globalmente scene-data e mask-data. scene-component.js contém caminhos assets/kitchen e app.js referências a fronts-all. A inspeção não estabelece que essas sejam as únicas dependências rígidas. A entrega inicial identifica outras dependências conforme são encontradas.

Gates por estágio. Para montar o primeiro experimento local, exigir SCN-01, validações de SCN-02 pertinentes ao trecho e isolamento suficiente de SCN-03, sem acesso a dados reais. Para incluir o caminho integrado em development, exigir SCN-01 a SCN-06 e SCN-08 para as capacidades expostas, com lacunas registradas. Para exposição hospedada ou pública, exigir SCN-07, permissões e publicação do contexto e os gates específicos da experiência. SCN-09 pode progredir por partes junto à segunda cena, com regressão coberta para cada alteração. A segunda cena pode existir antes do restante comercial estar pronto, com preço e recursos não suportados indisponíveis.

### Campanhas e dados

| ID | Entrega e critério verificável | Dependência |
|---|---|---|
| CAM-01 | Modelar campanha com ID, nome, endereços de origem explícita e datas originais e efetivas | GOV-02 |
| CAM-02 | Registrar mudança de vigência com motivo, data e classificação, preservando o histórico | CAM-01 |
| CAM-03 | Modelar empreendimento, torre, planta, unidade e ambiente com referências válidas | CAM-01 |
| CAM-04 | Vincular versão de coleção por ambiente de planta, representando exceção por unidade sem exigir editor inicial de apartamento | CAM-03 |
| CAM-05 | Definir preço base e pós por campanha, versão de coleção e revisão de módulo, rejeitando vínculo ausente e ambíguo | CAM-04 |
| CAM-06 | Homologar vigência, fuso, mudança de período, override e ativo/inativo. Cobrir datas-limite e duas campanhas | CAM-02, CAM-05 |
| CAM-07 | Reutilizar leitor, validador e cálculo V5 reais por adaptador versionado, demonstrando equivalência aplicável | CAM-05 |
| CAM-08 | Versionar e publicar campanha com referências, cobertura, revisão e conflito concorrente validados | CAM-04 a CAM-07 |
| CAM-09 | Definir endereçamento de múltiplos empreendimentos e inscrição automática de unidades antes da funcionalidade depender dessas escolhas | CAM-03 |
| CAM-10 | Versionar ajustes de acabamento, puxador, adicionais locais e globais e testar cálculo completo, incluindo indisponibilidade | CAM-07 |

### Admin, navegação e acesso

| ID | Entrega e critério verificável | Dependência |
|---|---|---|
| ADM-01 | Mapear todos os comandos atuais e seus novos destinos, com rastreabilidade dos cinco editores | GOV-08 |
| ADM-02 | Organizar Admin por tarefas de gestão, comercial, catálogo técnico e acesso, preservando as funções existentes | ADM-01 |
| ADM-03 | Criar consulta e edição de campanha, hierarquia, vínculos, preços, publicação e histórico em fatias. Cada fatia depende apenas dos contratos CAM que consome. A conclusão integral inclui CAM-01 a CAM-08 | CAM pertinente a cada fatia |
| ADM-04 | Disponibilizar administração de pessoas, vendedores, clientes e seus vínculos de campanha conforme escopo autorizado | ACE-02 |
| ADM-05 | Reutilizar tema, textos, estilos e componentes com validação de cascata, foco e variantes. Novas folhas ficam escopadas | GOV-08 |
| ADM-06 | Implementar abas, opções responsivas, favoritos por gesto e alternativa de teclado, sem estrela por opção | ADM-02 |
| ADM-07 | Testar menu fixo, rolagem interna e externa, recolhimento, foco, teclado, temas e móvel | ADM-06 |
| ADM-08 | Mostrar estados de carregamento, vazio, erro, conflito, alteração não salva e falta de acesso | ADM-02 |
| ACE-01 | Centralizar capacidade, escopo e projeção no servidor. Documentar sitemap, jornadas por perfil e matriz de ações, com navegação refletindo a autorização | GOV-02 |
| ACE-02 | Definir papéis iniciais de administração e vendedor, evitando assumir que staff já equivale a vendedor | ACE-01 |
| ACE-03 | Garantir que vendedor leia e altere somente negociações autorizadas e não receba custo ou margem em qualquer resposta | ACE-01, ACE-02 |
| ACE-04 | Preservar páginas públicas e restringir acesso temporário ao Configurador conforme o escopo de conjunto efetivamente concedido | ACE-01 |
| ACE-05 | Mapear gestão futura de grupos e permissões por e-mail, página, seção e ação. Implementar inicialmente se couber no mecanismo atual sem atrasar o essencial | ACE-01 |

### Público e contexto

| ID | Entrega e critério verificável | Dependência |
|---|---|---|
| PUB-01 | Adicionar seleção pública explícita de campanha e busca contextual por nome, endereço e CEP, exibindo campanha e endereço | CAM-01, ADM-05 |
| PUB-02 | Exigir regra explícita de divulgação e controle de preço por campanha e coleção, sem vazar custo em HTML, DTO, logs ou cache | CAM-08, ACE-01 |
| PUB-03 | Encaminhar cada móvel ao contexto correto, selecionando conjunto quando houver mais de um, preservando rota existente quando aplicável | CAM-04, PUB-01 |
| PUB-04 | Viewer recebe contexto versionado e disponibilidade, preserva cena e vistas existentes e trata indisponibilidade | SCN-03, PUB-02 |
| PUB-05 | Configurador alterna campanha, torre, unidade e conjunto permitidos, alerta antes de perder alterações e trata seleções compatíveis | SCN-03, ACE-04 |
| PUB-06 | Validar acesso público, sem campanha publicada, múltiplas campanhas, preço oculto, troca de contexto e falha de serviço | PUB-01 a PUB-05 |

### Comercial e documentos

| ID | Entrega e critério verificável | Dependência |
|---|---|---|
| COM-01 | Capturar configuração validada, fatos, versão, contexto e estimativa completos. Exibir resumo e permitir retorno autorizado | CAM-07, ACE-01 |
| COM-02 | Criar negociação com responsável, cliente, campanha, estado e revisão. Cobrir conflito de edição | COM-01, ACE-03 |
| COM-03 | Modelar desconto autorizado e recalcular no servidor com preço resolvido. Ausência de dado obrigatório bloqueia emissão | COM-02, CAM-10 |
| COM-04 | Versionar custo, comissão, bônus e sua incidência, mantendo campos privados em projeções administrativas. O escopo por campanha da comissão e bônus demonstrado na v4 depende de homologação | COM-02, ACE-03 |
| COM-05 | Modelar serviços, preço, custo e revisão por contrato de domínio aprovado | COM-04 |
| COM-06 | Editar, versionar e publicar modelos, seções e cláusulas condicionais por presença ou ausência de módulo e serviço, com IDs, ordem, prévia e autorização | COM-01, COM-05 |
| COM-07 | Emitir snapshot imutável de configuração, cliente, cálculo, template e texto. Testar alteração posterior sem reescrita | COM-03, COM-06 |
| COM-08 | Confirmar venda com referência à revisão válida e proteção transacional contra duplicação | COM-07 |
| COM-09 | Registrar eventos comerciais e administrativos essenciais com autor, entidade, hora, revisão e projeção autorizada | COM-02 |
| COM-10 | Entregar listagem e filtros de clientes, negociações, vendas e contratos entre campanhas autorizadas | COM-02, ACE-03 |
| COM-11 | Compor documento legível e imprimível com folha escopada. Assinatura real e cláusulas jurídicas dependem de contrato próprio | COM-07 |
| COM-12 | Demonstrar duas campanhas, um mesmo módulo, mudança de vigência, ausência de vínculo, nova proposta e contrato histórico | CAM-06, COM-07 |

### Entrega e consumo Netlify

| ID | Entrega e critério verificável | Dependência |
|---|---|---|
| OPS-01 | Identificar o ciclo de faturamento, o consumo de build minutes da equipe e os dados dos builds antes de cada lote hospedado. Controlar o limite operacional de 300 minutos por mês | Nenhuma |
| OPS-02 | Antes de acionar builds hospedados, registrar minutos já usados pela equipe, tempo estimado do lote e margem. Após os builds, registrar duração e total atualizado | OPS-01 |
| OPS-03 | Reunir mudanças em lotes, testar localmente e gerar preview somente quando necessário para gate ou comportamento hospedado | GOV-05 |
| OPS-04 | Definir e testar fluxo real de development, CI e deploy automático para evitar preview ou produção involuntários. Não alterar configurações sem avaliar o fluxo ativo | OPS-03 |
| OPS-05 | Evitar novos builds quando o consumo de minutos estiver indisponível ou a projeção exceder 300 minutos no período. Continuar desenvolvimento e testes locais e verificar alternativas proporcionais | OPS-01, OPS-02 |
| OPS-06 | Acompanhar builds de todos os projetos da equipe, builds automáticos e concorrentes, incluindo builds fracassados quando contados pelo medidor aplicável. Registrar a latência de medição e a margem disponível | OPS-01 |

O limite estabelecido por Eduardo é de **300 build minutes por mês**, considerando o consumo agregado da equipe e o ciclo efetivamente exibido na conta. Antes de cada lote hospedado, consultar o medidor oficial, considerar builds automáticos, em execução e previamente disparados, estimar o lote e preservar margem para imprevistos. Se não houver medição confiável, não contabilizar minutos como zero. Continuar com desenvolvimento e testes locais até obter um número confiável. O limite orienta o controle operacional, mas a precisão depende da atualização do medidor e de outros builds iniciados por integrantes ou automações.

Eduardo confirmou que a conta utiliza o plano legado. A documentação da Netlify atribui 300 build minutes por mês ao plano Free legado. O período exato e o consumo efetivo ainda devem ser verificados no painel. A confirmação do modelo veio do usuário, sem leitura independente do faturamento nesta rodada. Fontes: https://docs.netlify.com/manage/billing/billing-for-legacy-plans/legacy-pricing-plans/ e https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/billing-faq-for-credit-based-plans/ .

## 5. Lotes e paralelismo

| Lote | Entrega rápida | Execução paralela |
|---|---|---|
| 0 | GOV-01 a 04, ciclo e consumo de build minutes, inventário de automações de deploy e baseline de testes | Segunda cena em branch local e inventário visual |
| 1 | SCN-01 a 04 em recorte local, GOV-08 e ADM-01 | Modelagem de CAM e matriz de acesso |
| 2 | Segunda cena funcional com SCN-05, SCN-06 e capacidades declaradas. Primeiro recorte da reorganização Admin | Campanha e preço com fixtures, sem integração comercial promovida |
| 3 | Admin de campanha, vínculos e resolução de preço. Seleção de contexto público em ambiente local | Política comercial e cláusulas com fixtures |
| 4 | Identidade e autorização reais, captura e negociação | Viewer e Configurador contextual, testes de segunda cena |
| 5 | Contratos, vendas e histórico com fronteiras persistentes | Consolidação de UX, acessibilidade e revisão de consumo |
| 6 | Homologação integrada por riscos e liberação em lotes | Correções independentes e melhorias de método embutidas |

A ordem representa dependências e permite incorporar partes concluídas antes de toda a família. Um lote só depende dos IDs que seu recorte realmente consome. Subagentes podem executar investigação, implementação e revisão independentes. Toda delegação declara escopo, arquivos, base e resultado esperado. A integração central reconcilia o trabalho e os gates. Não transformar melhoria de método em etapa concorrente com a entrega.

## 6. Fluxo Git, testes e deploy

1. Atualizar refs, identificar mudanças concorrentes e selecionar menor recorte entregável.
2. Usar branch de trabalho a partir da base apropriada, sem sobrescrever alterações de terceiros. Fixar SHA e dependências do lote.
3. Executar testes de unidade, contrato e regressão proporcionais. Usar dados sintéticos para cenários comerciais. Registrar o que depende de integração hospedada.
4. Revisar divergências e evidências, integrar a development quando os gates pertinentes passarem. A main permanece estável e recebe lotes após validação. A revisão e a promoção seguem a política da seção 16, que substitui a confirmação humana genérica da emenda histórica.
5. Verificar workflows de push, PR e Netlify antes de qualquer operação que possa disparar deploy automático. Evitar preview e produção sem necessidade de teste ou gate. Se um gate realmente exigir ambiente hospedado, preparar primeiro os testes e dados para agrupar em um único lote.
6. Conferir consumo e margem antes e depois de uso hospedado. Registrar motivo, SHA, duração, métricas disponíveis e retorno. Não inferir consumo real a partir do tamanho de assets ou do número de acessos.
7. Atualizar registro de IDs e documentar limitações. Reconciliar branches por conteúdo e dependência antes de sua limpeza.

## 7. Gates transversais

- Segurança de acesso e privacidade no servidor para todas as rotas privadas. Testar usuário autorizado, outro vendedor, anônimo e erro de dependência.
- Compatibilidade e regressão da cena existente. O estado de cena incompatível nunca deve ser aplicado silenciosamente a outra.
- Integridade da V5, preços tipados, revisão de origem e erro explícito de configuração ou vínculo ausente.
- Dois temas, foco, teclado, tamanhos relevantes, estados de erro e alteração não salva nas interfaces alteradas.
- Histórico contratual imutável e proteção contra confirmação duplicada.
- Testes locais primeiro, com prova hospedada para identidade, sessão, publicação e outros comportamentos que não possam ser validados equivalentemente no ambiente local.
- As evidências identificam commit, configuração, fixture, comando ou ação e resultado. Uma evidência de outro commit não prova o estado atual sem verificação de equivalência.
- Nenhum preview ou deploy é gerado apenas para produzir evidência que o teste local já fornece.

## 8. Decisões pendentes de produto

- Ciclo efetivo e consumo corrente da conta de plano legado. O teto operacional solicitado está definido em 300 build minutes por mês.
- Precedência e transição pós-campanha, inclusive fuso, momento de virada, preço e estado ativo, e semântica do override.
- Política de endereço com múltiplos empreendimentos e inscrição automática de unidades.
- Política comercial de serviços, custos, comissões e desconto, incluindo bases de incidência.
- Divulgação pública de campanha e preço por coleção e configuração padrão quando várias campanhas forem públicas.
- Modelo de assinatura real, aprovação dos textos contratuais e obrigações legais, quando o produto chegar a essa etapa.
- Escopo real dos acessos temporários e momento da gestão granular de grupos.
- Papel dos recursos de imagem de campanha e os dados necessários para a segunda cena.

Essas decisões bloqueiam somente o comportamento que depende delas. O restante prossegue com fixtures ou estados explicitamente indisponíveis.

## 9. Critérios de encerramento da 1.0

Todos os IDs do escopo aprovado devem estar concluídos ou expressamente declarados não aplicáveis com justificativa e evidência. Não aplicável não equivale a implementação. As capacidades da segunda cena indicadas como disponíveis devem passar seus gates específicos. Itens futuros ou alterações aprovadas após o congelamento entram em emendas rastreáveis. A release final registra SHAs em development e main, evidências por ambiente, situação de publicação, medições e pendências aceitas.

## 10. Formato de emenda

Cada emenda registra identificador único, data, motivo, origem, requisitos e IDs afetados, novos IDs, dependências, mudança de custo ou prazo, risco, critérios de aceite, testes, migração e decisão. Preservar texto e evidência anteriores para auditoria. Corrigir requisitos existentes sem ocultar seu histórico. A emenda pode incluir um recorte urgente independente sem aguardar encerramento de outra família.

## 11. Rastreabilidade individual das propostas anteriores

Os MD-011 a MD-040 foram propostas discutidas neste chat, sem aprovação como IDs originais da v0.9. Esta matriz preserva a intenção de cada um e indica seus destinos na 1.0. A equivalência final depende de confrontar cada critério de aceite com os textos-fonte, incluindo partes distribuídas por vários IDs. Nenhum ID de destino é considerado concluído pelo mapeamento.

| MD proposto | Escopo original resumido | Destino proposto 1.0 |
|---|---|---|
| MD-011 | Inventário comercial | GOV-02, GOV-08 |
| MD-012 | Contrato de campanha | CAM-01 |
| MD-013 | Vigência efetiva | CAM-02, CAM-06 |
| MD-014 | Vínculos de revisão | CAM-04, CAM-05 |
| MD-015 | Resolução pós-campanha | CAM-06 |
| MD-016 | Adaptador V5 | CAM-07, CAM-10, COM-01 |
| MD-017 | Contrato de negociação | COM-02, COM-03 |
| MD-018 | Autorização comercial | ACE-01, ACE-02, ACE-03, ACE-04 |
| MD-019 | Projeção comercial | ACE-01, ACE-03, PUB-02 |
| MD-020 | Política financeira | COM-04 |
| MD-021 | Biblioteca contratual | COM-06 |
| MD-022 | Emissão imutável | COM-07 |
| MD-023 | Confirmação de venda | COM-08 |
| MD-024 | Histórico comercial | COM-09 |
| MD-025 | Shell comercial e Admin | GOV-08, ADM-02, ADM-05 |
| MD-026 | Fluxo de negociação | COM-01, COM-02, PUB-05 |
| MD-027 | Administração comercial | ADM-03, ADM-04, COM-04, COM-05, COM-06 |
| MD-028 | Homologação integrada | COM-12, PUB-06 e critérios transversais |
| MD-029 | Inventário completo do Admin | GOV-08, ADM-01 |
| MD-030 | Reorganização por finalidade | ADM-01, ADM-02, ADM-05 |
| MD-031 | Sitemap e jornadas por perfil | ACE-01, ACE-02, ACE-04, PUB-01, PUB-03, PUB-05 |
| MD-032 | Hierarquia de empreendimento | CAM-03, CAM-04, CAM-09 |
| MD-033 | Contexto na página principal | PUB-01, PUB-02, PUB-03 |
| MD-034 | Contexto no Viewer | PUB-02, PUB-04 |
| MD-035 | Contexto no Configurador | PUB-05 |
| MD-036 | Navegação do Admin | ADM-06, ADM-07, ADM-08 |
| MD-037 | Serviços e cláusulas condicionais | COM-05, COM-06, COM-07 |
| MD-038 | Evolução de permissões | ACE-05 |
| MD-039 | Migração e diagnóstico | GOV-09 |
| MD-040 | Rastreabilidade dos protótipos | GOV-02, GOV-04, GOV-08 |

MD-028 é uma homologação distribuída. COM-12 e PUB-06 cobrem cenários relevantes, porém a conclusão exige também os critérios transversais pertinentes. MD-039 exige investigação e especificação, sem presumir que uma tela de migração exista ou deva ser criada.

## 12. Referências adicionais

- [Protótipo v4](https://chatgpt.com/library?file_id=libfile_704ae6cc50988191a34c3d3841b76c6c&account_id=personal)
- [Correção local de menu](https://chatgpt.com/library?file_id=libfile_2d264bc312208191b46d7f58591af649&account_id=personal)
- [Mapa de componentes](https://chatgpt.com/library?file_id=libfile_17b9c055f9c48191a5396b57d2c80252&account_id=personal)
- [Plano de interfaces](https://chatgpt.com/library?file_id=libfile_ac28089eda0081919c03ed571c418d6d&account_id=personal)
- [Prova comercial isolada](https://chatgpt.com/library?file_id=libfile_6bfacaf4351c81918c049256ebab8993&account_id=personal)
- [Dependência fixa de máscaras](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/app/core/scene-component.js)
- [Entrada do Configurador](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/app/config/index.html)

## 13. Matriz de componentes e estilos por entrega

Esta matriz parte das 26 áreas do arquivo `MAPA.md` do ZIP de componentes e foi confrontada com arquivos do Produto no commit `9e046a7644a1dacdee844f402ef6d03167496b1d`. Classes e folhas identificadas são evidência de presença, sem garantir que o comportamento seja um componente importável ou esteja compatível com a nova tela. O commit de destino será reconferido ao iniciar cada lote. Os caminhos abaixo pertencem ao Produto, salvo quando indicados como protótipo.

| Área | Fonte ou padrão existente | Decisão de integração | IDs da 1.0 |
|---|---|---|---|
| 01 Cabeçalho privado | `app/admin.html`, `private-header`, `private-header__brand`, `private-header__actions` | Reusar a composição existente, marca, tema e ações | ADM-02, ADM-05 |
| 02 Menu privado | `private-menu`, `app/core/private-navigation.js` e bundle carregado | Reutilizar integração do Produto, verificar conta, foco e autorização | ADM-02, ACE-01 |
| 03 Abas de grupos | `admin-tabs`, `admin-tab`, `is-active`, `app/admin/admin.css` | Adaptar grupos sem perder semântica e teclado | ADM-02, ADM-06 |
| 04 Opções de grupo | `admin-tabs--nested`, `admin-tab` | Adaptar subnavegação e painéis aos destinos preservados | ADM-02, ADM-06 |
| 05 Favoritos | Padrões de botão existentes, sem componente equivalente comprovado no mapa | Criar comportamento pequeno com gesto e alternativa de teclado. Não usar estrela junto às opções | ADM-06, ADM-07 |
| 06 Título de tela | `admin-heading`, `eyebrow`, `intro`, `admin-heading__meta` | Reaproveitar padrão, confirmar consumidor e variante no SHA de destino | ADM-05, COM-10 |
| 07 Cartões | `admin-card`, `editor-card`, `editor-grid` | Reaproveitar composição e comportamento adequado | ADM-05 |
| 08 Campos | `data-field`, `admin-field`, rótulos nativos | Reusar marcação e validação. `admin.js` monta campos em editores | ADM-03, COM-02 |
| 09 Ações | `button`, `button--primary`, `button--secondary`, `text-button`, `editor-actions` | Reaproveitar estados e hierarquia de ações | ADM-05 |
| 10 Barra de ferramentas | `panel-toolbar`, `admin-note` no CSS | Candidata a reuso. Confirmar consumidores e semântica | ADM-03, COM-10 |
| 11 Mensagens | `message`, `data-kind`, estilos do Admin | Aplicar estado, texto associado e anúncio acessível | ADM-08 |
| 12 Visão geral comercial | `editor-grid`, `editor-card`, `admin-heading` | Adaptar grade de métricas ao escopo autorizado | COM-10, ACE-03 |
| 13 Listas e tabelas | `commercial-table`, `commercial-row` no draft | Não há equivalência comprovada no `admin.css` consultado. Procurar consumidor compartilhado antes de criar tabela semântica escopada | COM-10 |
| 14 Negociação | `editor-grid`, `editor-card`, `data-field`, `button` | Reusar padrões e manter composição em leitura na negociação | COM-01 a COM-03 |
| 15 Resumo da configuração | `admin-note`, lista `commercial-facts` do draft | Adaptar lista dos fatos reais recebidos e preservar origem | COM-01 |
| 16 Contrato e impressão | `commercial-document`, `document-warning` no draft | Definir documento semântico e folha de impressão escopada. Não foi encontrado equivalente no `admin.css` consultado | COM-07, COM-11 |
| 17 Custos e comissões | `editor-card`, `editor-grid`, `data-field`, botões | Reutilizar formas de edição, com autorização e dados privados no servidor | COM-04, ACE-03 |
| 18 Modelos contratuais | `editor-card`, `data-field`, `textarea` | Adicionar editor de seções e cláusulas por ID, versão e condição | COM-06 |
| 19 Histórico e diagnóstico | `editor-card`, `message`, `details/summary` | Adaptar histórico autorizado. Diagnóstico de mock fica restrito ao desenvolvimento | COM-09 |
| 20 Campanhas e vínculos | `admin-tabs`, `data-field`, `editor-card`, `panel-toolbar` candidato | Construir painéis por fatia, com fontes e herança explícitas | CAM-01 a CAM-04, ADM-03 |
| 21 Preços | `pricing-field`, `data-field`, `editor-card`, `renderPricing()` em `app/admin/admin.js` | Reusar padrão de edição e contrato de preços, modelar vínculo e período de campanha | CAM-05 a CAM-10, ADM-03 |
| 22 Editores técnicos | `admin-tabs`, `stage-card`, `editor-card`, `hierarchy-group` | Preservar os cinco editores, suas entradas e contratos. Mapear onde cada ação foi colocada | ADM-01, ADM-02 |
| 23 Página principal | `app/index.html`, `/public-theme.css`, `/landing/landing.css`, `/ui-theme.css`, `site-header`, `environment-browser`, `button-dark` | Adaptar contexto público e seleção. Conferir cascata de cada classe, especialmente `environment-browser` | PUB-01 a PUB-03 |
| 24 Viewer | `app/viewer/index.html`, `/viewer/viewer.css`, tema público e `core/scene-component.css`, classes `viewer-header`, `viewer-block`, `block-overview`, `block-scene` | Preservar cena e vistas. Adicionar contexto e projeção autorizada | PUB-02, PUB-04 |
| 25 Configurador | `app/config/index.html`, `styles.css`, `core/scene-component.css`, `scene-component.js`, `state.js`, `pricing.js` | Reutilizar runtime e controle da cena. Acrescentar seletor contextual e tratamento de estado incompatível | SCN-03 a SCN-06, PUB-05 |
| 26 Tema, foco e textos | `/ui-theme.css`, `app/core/ui-theme.js`, `app/core/ui-copy.js`, `ui-theme-toggle`, `:focus-visible` | Manter autoridade visual e textual existente, sem criar paleta paralela | ADM-05, ADM-07, PUB-06 |

No Admin consultado, `admin/admin.css` é carregado antes de `/ui-theme.css`, e os scripts incluem tema, textos, navegação privada em bundle e `admin-tabs-keyboard.js`. O documento do mapa referencia versões anteriores e contém a sugestão de estrela para favoritos. A preferência posterior de Eduardo elimina a estrela por opção e prevalece para esta proposta.

O mapa de componentes e a v4 não comprovam que funções locais `head`, `card`, `field`, `btn` e `table` sejam componentes públicos importáveis. Cada abstração nova deve ter consumidor real. A substituição dos mocks de `commercial-policy.js`, `contract-rules.js`, `service-catalog.js`, `commercial-connections.js` e `demo-access.js` ocorre por contratos reais conforme suas famílias de IDs. O protótipo não comprova autenticação, persistência ou publicação.

Fontes para esta matriz: [Admin HTML](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/app/admin.html), [CSS do Admin](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/app/admin/admin.css), [controlador de navegação](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/app/core/private-navigation.js), [página inicial](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/app/index.html), [Viewer](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/app/viewer/index.html) e [Configurador](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/app/config/index.html).

## 14. Marcos observáveis e caminho crítico

Estes marcos detalham a seção 5 e não exigem uma branch ou PR por linha. Um ID pode ficar parcial ao fim de um marco. Uma prova com fixture não encerra a implementação real. O inventário estático e a política de reexecução estão nas seções 15 a 21 e nos anexos vinculados. A comprovação de proteção efetiva e a medição de execuções continuam pendentes.

| Marco | Mínimo para iniciar e escopo | Entrega observável | Pode avançar em paralelo |
|---|---|---|---|
| M0 Base | GOV-01, GOV-02, GOV-04 e OPS-01/04 no recorte inicial | Base e alterações concorrentes identificadas, fluxo de deploy entendido e consumo conhecido para qualquer uso hospedado | Preparar ativos da cena e mapear componentes |
| M1 Cena experimental | SCN-01, partes necessárias de SCN-02, SCN-03 e SCN-09, mais SCN-08 | Segunda cena abre localmente com contexto de dados coerente e capacidades não suportadas registradas | GOV-08 e ADM-01 |
| M2 Cena utilizável e shell | SCN-04 a SCN-06 no recorte exposto. ADM-02/05/08 em fatia | Alternância local preserva a cena anterior. Entrada administrativa agrupada preserva os editores existentes | Modelar campanha e contratos de acesso |
| M3 Hierarquia | CAM-01 a CAM-04 e fatia correspondente de ADM-03 | Criar e consultar campanha, empreendimento, planta, ambiente e vínculo usando fixtures ou armazenamento aplicável | ADM-06/07 e ACE-01/02 |
| M4 Preços e V5 | CAM-05/06/07/10 conforme recorte | Duas campanhas resolvem vínculo, vigência e ajustes aplicáveis sem valor global implícito | PUB-01/03 e protótipos locais de serviços e cláusulas |
| M5 Contexto integrado | CAM-08, fatia de publicação de ADM-03, PUB-02/04/05 e ACE-04 aplicáveis | Página, Viewer e Configurador apresentam contexto autorizado. Publicação só ocorre quando sua fronteira estiver pronta | Preparar captura comercial com fixture |
| M6 Negociação e acesso | ACE-03, COM-01 a COM-04 e COM-09/10 conforme recorte | Vendedor autorizado captura configuração e trabalha em negociação própria, com projeção financeira correta | Evolução da segunda cena e interface de templates |
| M7 Venda e contrato | COM-05 a COM-08 e COM-11/12 | Emitir contrato preservado e confirmar venda sem duplicação com os contratos reais disponíveis | Ajustes de UX e outras capacidades independentes |
| M8 Exposição em lote | SCN-07 e critérios do uso pretendido. Promoção comercial sujeita à reconciliação histórica e à política da seção 16 | Capacidades prontas podem ser liberadas em lote, com prova do ambiente quando necessária | Outras frentes permanecem locais ou em development |

As dependências não pressupõem que o marco anterior esteja integralmente fechado. Exemplo: a consulta administrativa de campanhas pode começar após o contrato de seus campos, enquanto publicação e conflito de revisão aguardam CAM-08. Interface com fixture serve para investigação e desenho, com dados e limitações marcados, e a conclusão do ID exige suas fronteiras reais.

Para cada marco, o registro deve identificar entrega, IDs totais ou parciais, fonte de dados, commit, responsável pela integração, impedimentos e resultado de validação proporcional. Antes de alterar `development` ou abrir PR, verificar se o fluxo atual dispara build ou preview. O orçamento mensal de 300 minutos inclui os outros projetos e automações da equipe.

## 15. Inventário preliminar de gates e cobertura

Levantamento em leitura dos workflows e fontes. Produto fixado em `development@9e046a7644a1dacdee844f402ef6d03167496b1d` e `main@3f79d4ffa7a85231f865fdaf3c0dc3678d82af7f`. Design System em `main@7a2e1f36a571248e0b68778acce10e38fe4d760b`. Esses SHAs são referências observadas, não garantias do HEAD de cada execução futura. Havia 76 arquivos de workflows no Produto consultado, o que não implica 76 checks obrigatórios. A tabela resume famílias prioritárias. O inventário complementar lista e analisa estaticamente os 76 arquivos YAML do Produto, com filtros e jobs, e os oito workflows ativos do Design System. A leitura estática não comprova quais checks são obrigatórios ou quais runs efetivamente ocorreram.

### 15.1 Produto

| Gate ou mecanismo | Quando aparece nas fontes consultadas | Cobertura e limite |
|---|---|---|
| [Plano de impacto advisory](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/.github/workflows/development-test-impact-plan.yml) | PR para development com paths definidos. Push de paths específicos também aciona jobs pertinentes | O [seletor](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/tools/ci/select-test-bundles.mjs) sugere bundles e valida o mapa. Não pula nem cancela checks |
| [Buyer configuration boundary](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/.github/workflows/buyer-configuration-boundary.yml) | PR e push em main/development com paths listados | Leitor V5, save CAS, DTO Buyer, segurança de endpoints, sessão temporária e preflight local |
| [Access and temporary-session boundaries](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/.github/workflows/development-access-dto-boundary.yml) | PR e push por paths em main/development e dispatch | Política e fronteira locais, testes de navegador e ciclo de vida em PostgreSQL descartável |
| [Viewer base price contract](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/.github/workflows/viewer-base-price-contract-gate.yml) | PR e push em main/development por paths | Contrato de preços públicos, projeção e save. Não substitui provas de autorização ou da campanha futura |
| [Build purity](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/.github/workflows/app-build-purity.yml) | PR e push por paths em main/development | Build, pureza e páginas geradas. Verificar mudanças de compilador, fontes e saídas |
| [Candidate assets](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/.github/workflows/candidate-assets.yml) | PR por paths, push em main e execução manual conforme arquivo | Proveniência, máscaras, alpha e pixels. Comparar com fidelity antes de inferir redundância |
| [Variant fidelity](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/.github/workflows/variant-fidelity.yml) | Conforme eventos e paths no arquivo | Render e fidelidade de variantes. Mesmo renderizador pode atender propósito distinto do gate de assets |
| [Public navigation semantic](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/.github/workflows/development-public-navigation-semantic.yml) | PR/push segundo filtros definidos. O job WebKit hospedado tem condições de PR para development não draft | Uma prova local e outra vinculada ao preview do head exato têm fronteiras diferentes |
| [Public routing before clerk](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/.github/workflows/public-routing-before-clerk.yml) | Filtros de PR/push. O job hospedado incide em PR não draft para main | Roteamento estático e fronteira hospedada. Checar contexto e SHA do preview |
| [Public production readonly](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/.github/workflows/public-production-readonly.yml) | Conforme os eventos do workflow | Leitura e verificação da produção, sem pressupor novo deploy |
| [Merged PR cleanup](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/.github/workflows/branch-hygiene-merged-pr-cleanup.yml) | PR fechada e integrada nos destinos previstos, com condições no próprio workflow | Automação com escrita que pode remover head após verificação. Revisar sua incidência antes do merge |

O [catálogo de impacto](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/tools/ci/test-impact-bundles.json) consultado lista 18 bundles e 25 asserções representativas. Os crosswalks TST-002 e TST-004 são parciais conforme seu escopo. Diff vazio, caminho desconhecido ou alterações em infraestrutura do seletor, workflows ou package acionam fallback para todos os bundles catalogados. O seletor não prova cobertura completa, especialmente hospedada.

### 15.2 Design System

| Gate ou mecanismo | Acionamento observado | Cobertura e efeito |
|---|---|---|
| [Branch hygiene](https://github.com/EAKerber/MobiliPresenter2D_DesignSystem/blob/7a2e1f36a571248e0b68778acce10e38fe4d760b/.github/workflows/branch-hygiene.yml) | PR por paths de higiene, push main, agenda semanal e dispatch | Testes, compilação, observação e plano. Job observado é audit-only |
| [Bounded branch hygiene](https://github.com/EAKerber/MobiliPresenter2D_DesignSystem/blob/7a2e1f36a571248e0b68778acce10e38fe4d760b/.github/workflows/branch-hygiene-bounded.yml) | PR por paths de higiene. Push main se `ops/branch-hygiene-batch.json` mudar | Auditoria em PR. Push elegível pode aplicar exclusões de refs e fazer readback. Revisar lote e efeito antes de integrar |
| [Merged PR cleanup](https://github.com/EAKerber/MobiliPresenter2D_DesignSystem/blob/7a2e1f36a571248e0b68778acce10e38fe4d760b/.github/workflows/branch-hygiene-merged-pr-cleanup.yml) | Fechamento de PR integrada para main, com condições de elegibilidade | Pode remover head após verificação de preservação |
| [P-TOKEN-01](https://github.com/EAKerber/MobiliPresenter2D_DesignSystem/blob/7a2e1f36a571248e0b68778acce10e38fe4d760b/.github/workflows/p-token-01-reference-export-gate.yml) | PR/push main por paths definidos de decisões, exportador, testes, artefatos ou workflow | Geração, proveniência e escopo do artefato. Não prova CSSOM e renderização no Produto |
| [VIS-002C v0.3](https://github.com/EAKerber/MobiliPresenter2D_DesignSystem/blob/7a2e1f36a571248e0b68778acce10e38fe4d760b/scripts/verify-vis002c-long-copy-v03.mjs) | Verificador local identificado. Confirmar acionamento por workflow no SHA de destino | Decisão, seletores, contraste calculado, manifesto e CSS. Prova visual do Produto é outra fronteira |

Consulta à ref development do Design System retornou 422. Isso não prova inexistência por todos os meios. O handover consultado aponta main como autoridade do DS. Antes de operar, verificar branch efetiva, regras de proteção e fluxo vigente para o repositório específico. A estratégia de development como buffer aplica-se ao Produto e, no DS, requer branch de integração existente ou outra forma de agrupar/revisar lotes sem presumir uma ref não verificada. Não criar ramo ou alterar política apenas para simular essa estrutura.

### 15.3 Sobreposição observada e riscos

| Sobreposição | O que foi observado | Decisão preliminar |
|---|---|---|
| Buyer boundary e access DTO | `node app/tools/test-v5-endpoint-safety.js` e `test-published-buyer-projection.js` aparecem em ambos | Os jobs também abrangem conjuntos distintos, incluindo browser e banco. Não remover job por ter comandos iguais |
| Buyer boundary e Viewer price | `test-v5-normal-save.js` aparece em ambos | Uma execução idêntica pode ser evidência para a mesma asserção no mesmo contexto. Os contratos restantes continuam próprios |
| Viewer price wire | `tests/ci/viewer-price-wire-contract.test.cjs` em mais de um workflow | Conferir comando, inputs, fixtures, evento e demais verificações antes de racionalizar |
| Build/pages | `npm run pages:check` aparece como linha de comando em 24 workflows consultados | Medir por evento e SHA. Mesmo comando em outra base, runner ou etapa pode ter propósito independente |
| Assets e fidelity | Ambos usam `tools/render_variant_fidelity.py` em seus fluxos | Comparar entradas, parâmetros e asserções. Assets também cobre integridade e proveniência |
| Higiene DS | Workflows repetem testes e observação | Auditoria geral, lote exato e apply têm efeitos e condições diferentes |

Uma coincidência de comando é hipótese de otimização. Ela só se torna uma eliminação segura após comparar inputs, configuração, fixtures, SHA da árvore efetivamente testada, ambiente, cobertura, evento, resultado consumido e exigência de check. Não alterar workflows existentes para reduzir execuções antes dessa prova e de validar as proteções reais.

A API de proteção de branch do Produto retornou 403 durante a consulta. Não foi possível confirmar integralmente regras de proteção ou exigências organizacionais. `protected=false` em outra resposta ou ausência de um status visível não prova inexistência de ruleset. Os checks técnicos efetivamente exigidos pelo repositório continuam obrigatórios.

## 16. Política de revisão, integração e decisão

### 16.1 Desenvolvimento e `development`

Cada lote destinado a development recebe revisão especial antes de integrar. Ela examina base e diff efetivo, mudanças concorrentes, contratos e consumidores afetados, regras e artefatos gerados, conflitos, evidência e testes no contexto aplicável, compatibilidade, impactos aos usuários e efeitos automáticos de CI/deploy/higiene. Conferir o SHA final ou demonstrar equivalência conforme a seção 17. A revisão pode ser feita por subagente ou pelo responsável com checklist verificável. Não há exigência artificial de segunda pessoa.

A revisão especial não exige nova autorização humana. Corrigir problemas encontrados e prosseguir dentro do escopo autorizado. Se um gate ou permissão técnica bloquear integração, investigar e continuar com trabalho independente. Um teste skipped, cancelado ou sem evidência não é aprovado. Relatar bloqueio concreto se não for possível concluí-lo.

### 16.2 Promoção para `main`

Revisar o diff real entre a base atual de main e o candidato de development, incluindo alterações de terceiros, equivalência semântica após squash, contratos, migrações, reversão, gates aplicáveis, automações, consumo e eventual deploy. Main deve receber lotes coerentes. Promover autonomamente uma mudança de escopo claro, risco administrável e efeitos compreendidos, sem confirmação genérica por ser main. Seguir proteções técnicas vigentes.

Pedir decisão quando a promoção envolver risco significativo, interpretação realmente ambígua e difícil de corrigir em caso de erro, mudança de direção geral ou uma ação destrutiva/irreversível que exija autorização. Não pedir novamente o que já foi autorizado. Preparar antes um resultado concreto e explicar alternativas e consequências. Evitar operações destrutivas desnecessárias e considerar efeitos automáticos de merges e manifests.

Esta orientação de Eduardo substitui a revisão humana geral prevista na redação da emenda comercial histórica. O histórico não é reescrito. Reconciliação dos 125 IDs, aplicabilidade, evidências, verificações técnicas e decisões de risco continuam tratadas conforme suas condições reais. Se alguma condição histórica aplicável permanecer sem prova, registrar e solucionar antes de depender dela, sem interpretar N/A como falha nem como implementação.

### 16.3 Higiene antes e depois de um lote

- Identificar repo, refs, SHA, árvore de trabalho, PRs, branches e alterações concorrentes relevantes. Ler instruções aplicáveis ao local e confirmar dados ou fixtures adequados.
- Conferir diff real e dependências por conteúdo, inclusive commits squash/cherry-pick. Identificar outputs gerados, consumers e impacto de alteração de base.
- Conferir triggers e efeitos de PR, push, merge, manifests e integrações externas. Verificar consumo e janela dos 300 build minutes antes de ação que possa acionar Netlify.
- Separar automações somente de leitura das que podem publicar, alterar dados ou excluir branches. Nenhum preview deve ser disparado sem necessidade, porém uma verificação obrigatória ou prova hospedada necessária não é substituída por uma local sem equivalência.
- Após integração, confirmar SHA e resultados aplicáveis e atualizar registro e handover. Não excluir branches divergentes, úteis ou com dependências abertas só para atingir soft cap. Uma limpeza usa conteúdo, preservação, head atual, disposições e readback, respeitando autorizações existentes.

## 17. Política de gates, reexecução e custo

### 17.1 Sempre aplicável por lote

Antes de integrar qualquer lote, verificar base/head e diff reais, conflitos, escopo, efeitos automáticos e seleção de testes por impacto, inclusive dependências e consumidores. Registrar o resultado dos checks exigidos e os resultados proporcionais à mudança. Registrar falha, ausência ou bloqueio separadamente de aprovação. Rever e reaplicar este processo quando houver alterações que mudem as entradas relevantes ou o candidato de integração. Não significa executar toda a suíte ou gerar deploy a cada alteração.

### 17.2 Matriz inicial de incidência

| Mudança | Verificações a selecionar conforme impacto, além dos checks reais obrigatórios | Evidência de ambiente hospedado |
|---|---|---|
| Documentação pura sem alterar dados executáveis, scripts ou manifestos | Integridade de links, IDs, referências e ferramentas documentais diretamente afetadas | Apenas se documento ou publicação hospedada for objeto da mudança |
| CSS, texto, componentes e navegação | Contrato de componentes, cascata, temas, foco, teclado, responsividade e consumidores afetados | Quando a fronteira real de navegação, integração ou workflow aplicável exigir preview |
| Cena, máscaras, assets, geometria | Integridade, referência de assets, máscaras e fidelidade das cenas afetadas, incluindo regressão da primeira cena | Quando CDN, paths, publicação ou comportamento real não puderem ser provados localmente |
| V5, estados, preços, campanhas e projeções | Leitor/validador, consumidores, cálculo, indisponibilidade, concorrência e contratos afetados | Quando a publicação real, identidade, Blob ou integração hospedada for parte da mudança |
| Acesso, sessão, negociação e dados privados | Política no servidor, fronteiras positivas e negativas, projeções, ciclo de sessão, banco ou browser conforme consumidores afetados | Quando a prova exigir identidade, sessão, configuração ou serviço real não equivalentes localmente |
| Templates, contratos, vendas e eventos | Condições, snapshots, revisão, concorrência e consumidores afetados | Quando persistência ou autorização do ambiente real forem parte do gate |
| Workflow, seletor, dependência, runner ou gerador | Testes do próprio mecanismo, validação dos acionadores, caminhos, geração, consumidores e fallback amplo quando há incerteza | Somente se a fronteira alterada exigir execução hospedada ou configuração do serviço |
| Limpeza de branches ou manifestos de lote | Plano atual, head exato, preservação, dependências, auditoria e readback das ações previstas | Conforme necessidade real do executor externo e autorizações válidas |

O impacto de uma mudança é determinado por comportamento e consumidores, não pela extensão do arquivo ou pelo nome do diretório apenas. O catálogo atual ajuda a descobrir caminhos, mas permanece advisory. Um path desconhecido, seleção vazia, CI/runner/lockfile/infraestrutura alterada ou dependência não mapeada exige fallback conservador e investigação.

### 17.3 Reutilização de evidência e reexecução

Registrar fonte do resultado, data, commit e árvore ou artefatos testados, teste e asserções, runner/runtime e dependências, configuração relevante sem segredos, fixtures, consumidores, parâmetros e resultado. Quando fizer sentido, incluir URL do run, contexto do deploy, SHA de preview, plataforma e variáveis sem valores sensíveis.

Reutilizar um resultado para uma asserção somente quando for possível demonstrar equivalência dos inputs relevantes, código, contrato, consumidor, dados, configuração e ambiente. Comparar árvores e efeitos reais após rebase, squash, cherry-pick ou troca de base. Um hash diferente por si só não prova mudança funcional. Hash ou nome iguais por si só não garantem que contexto, dados externos ou política sejam iguais. Para dependências externas, estado mutável, tempo ou provas visuais/hospedadas, verificar se a evidência continua válida no contexto presente.

Reexecutar o recorte afetado quando código, dependência, contrato, consumidor, fixture, gerador, parâmetro, runtime, dados relevantes ou ambiente mudarem e puderem alterar o resultado. Também reexecutar quando o teste exige head ou preview exato, ou quando não for possível comprovar equivalência. Para flakiness ou falha, diagnosticar e preservar o resultado. Uma repetição focalizada pode ajudar no diagnóstico, mas não apaga a falha nem substitui correção. Checks exigidos pela proteção devem passar no contexto exigido, mesmo quando há evidência prévia equivalente.

### 17.4 Otimização sem perda de cobertura

1. Coletar métricas reais de duração e frequência por evento, SHA, workflow e job. Separar tempo GitHub Actions de build minutes Netlify.
2. Mapear comando, asserções, contrato, risco, paths, consumidores, fixture, ambiente e resultados para os checks prioritários.
3. Apontar sobreposições candidatas e verificar igualdade real de execução. Preservar checks requeridos, provas de fronteira, testes negativos e efeitos independentes.
4. Experimentar seleção em modo consultivo, comparar contra execução completa e investigar falsos negativos e paths desconhecidos.
5. Propor alteração de workflow somente com comparação antes/depois, preservação de status checks, validação de acionadores e fallback. Revisar especialmente em development. Nenhuma mudança de gate é autorizada apenas pelo presente inventário.
6. Reaproveitar setup ou artefato de execução apenas quando o ambiente e os inputs puderem ser validados, sem tornar indisponível um check requerido ou criar dependência frágil entre jobs.
7. Registrar economia observada, cobertura retida e regressões por lote. A otimização é incorporada ao trabalho normal, sem virar programa separado bloqueante.

## 18. IDs de operação de gates

Os itens seguintes acrescentam obrigações à proposta ainda em revisão. Seus resultados podem ser entregues junto aos lotes funcionais. O inventário inicial da seção 15 é um ponto de partida, não conclusão destes IDs.

| ID | Resultado esperado | Dependência |
|---|---|---|
| GAT-01 | Inventariar gates, scripts, eventos, filtros, jobs, comandos, resultados e efeitos externos nos SHAs de destino dos dois repositórios | GOV-01 |
| GAT-02 | Mapear cada gate aos contratos, consumidores, risco, fixtures e testes positivos/negativos. Identificar lacunas | GAT-01 |
| GAT-03 | Identificar sobreposições por asserção e contexto, separando coincidência de comando de duplicação comprovada | GAT-02 |
| GAT-04 | Manter matriz de incidência por mudança e fallback conservador, com seletor advisory até qualquer evolução validada | GAT-02, GOV-07 |
| GAT-05 | Registrar política de evidência, equivalência e reexecução por alteração relevante, respeitando checks obrigatórios | GAT-01 |
| GAT-06 | Revisar acionadores de preview, produção, limpeza e seus efeitos, integrando orçamento de build minutes | GAT-01, OPS-01 |
| GAT-07 | Validar alterações do próprio CI e de sua seleção com caminhos positivos, negativos e não classificados | GAT-04 |
| GAT-08 | Medir custo e cobertura antes/depois de otimizações e manter alternativa conservadora para regressões | GAT-03, GAT-04 |
| GAT-09 | Registrar revisão especial de development e revisão de promoção main com decisões, efeitos e evidências proporcionais | GOV-05 |

## 19. Limites desta revisão

O mapeamento é preliminar e se baseia em leitura estática e consultas pontuais aos repositórios e ao projeto Netlify. Não foi executada suíte, preview, deploy, limpeza ou alteração nos repositórios. A proteção efetiva de branches não foi integralmente verificável. O conector Netlify confirmou o deploy de produção observado, mas não disponibilizou aqui as configurações completas de build, os acionadores automáticos nem a medição atual de minutos. Verificar esses elementos antes de depender deles. Foram lidos os 76 arquivos de workflow do Produto e os oito do Design System nas árvores fixadas, sem afirmar que todos os testes, asserções, rulesets ou integrações externas estejam integralmente catalogados.


## 20. Aprofundamento do inventário e decisões prioritárias

Esta seção detalha a seção 15, com leitura estática das fontes fixadas. Não altera regras de reexecução nem concede dispensa de checks. Os três anexos abaixo preservam o detalhamento.

- [Inventário integral dos workflows do Produto](https://chatgpt.com/library?file_id=libfile_cd0b772de7bc8191839ca0a0f381ff8e&account_id=personal), com 76 arquivos YAML, eventos, filtros, jobs, condições e comandos extraídos.
- [Análise de impacto e sobreposição](https://chatgpt.com/library?file_id=libfile_8f357bd1fb6c8191960fc7db330dd86d&account_id=personal), com 18 bundles, comandos declarados, exemplos de seleção, lacunas e propostas de verificação.
- [Inventário integral dos workflows do Design System](https://chatgpt.com/library?file_id=libfile_16ebe6d3697481919907ad572db09d8b&account_id=personal), com oito workflows, seus eventos, condições, efeitos e pontos de atenção.

### 20.1 Extensão dos achados

No Produto, dos 76 YAML, 63 declaram push, 61 dispatch, 44 pull_request, um pull_request_target e um schedule. Esses números são presenças de eventos nos arquivos, com sobreposição entre categorias, e não contagem de execuções ou de checks exigidos. `npm run pages:check` ocorre como linha em 24 workflows, o teste de segurança do endpoint V5 em cinco e a projeção Buyer em quatro. Não há equivalência comprovada apenas pela repetição do comando.

Além dos workflows de branch já identificados, `evidence-cleanup-apply.yml` e `evidence-resume-approved.yml` podem acionar fluxos de limpeza sob suas condições. Workflows de limpeza aprovada incluem condições de dispatch e confirmação. Esses arquivos e o estado atual devem ser inspecionados antes da operação, sem inferir que toda execução seja destrutiva.

No Design System, `ds-dag-tag-retain.yml` pode criar até oito tags históricas em push main que altere o próprio workflow, sob validações. `ds-terminal-operational.yml` pode remover uma branch operacional em push main que altere `ops/ds-last-branch-retirement.json`, sob validações. `p-token-02b-contextual-export.yml` valida exportação contextual distinta de P-TOKEN-01. `vis002c-long-copy-v03.yml` é acionado por PR para main em seus paths previstos, não por push main no arquivo consultado. Não presumir equivalência entre esses gates.

A consulta direta de branch protection retornou 403. A consulta pela interface chegou à proposta de vincular Google ao GitHub, sem concluir a vinculação. A decisão posterior foi seguir sem essa alteração de login. A ref `development` do Design System retornou erro de branch não encontrada na consulta específica. A main é apontada como autoridade pelo handover do DS. Não foram comprovadas todas as políticas organizacionais nem o comportamento de integrações externas.

### 20.2 Duas correções candidatas do catálogo advisory

1. O bundle `v5-normal-save-concurrency` descreve `buyer-configuration-boundary.yml` como PR e push em todas as branches. O workflow fixado limita PR e push a main/development e usa filtros de paths. Corrigir a descrição depois de conferir a paridade completa. Isso não comprova falha de execução do gate.
2. O bundle `admin-hierarchy-editing` lista duas vezes o comando do teste de retenção visual. O workflow `admin-hierarchy-browser.yml` consultado contém uma execução desse comando. Reconciliar o inventário e considerar um teste de duplicação que aceite repetições explicitamente justificadas. Isso não demonstra duas execuções no job.

Referências: [catálogo de impacto](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/tools/ci/test-impact-bundles.json), [workflow Buyer](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/.github/workflows/buyer-configuration-boundary.yml), [workflow Admin](https://github.com/EAKerber/MobiliPresenter2D/blob/9e046a7644a1dacdee844f402ef6d03167496b1d/.github/workflows/admin-hierarchy-browser.yml).

### 20.3 Ordem prática de racionalização

| Prioridade | Ação | Evidência e limite de aceite |
|---|---|---|
| P0 | Corrigir as duas descrições no catálogo, preservando seletor e fallback | Comparar workflow e catálogo no SHA candidato e executar os testes pertinentes do seletor e inventário. Uma mudança documental no catálogo não altera por si o acionamento real |
| P1 | Comparar `pages:check`, segurança V5 e Buyer duplicados | Levantar evento, base, comando, dependências, versão do runner, configuração, fixtures e resultado. Quantificar runs reais antes de propor consolidação |
| P1 | Inventariar todas as automações com escrita | Associar arquivo, evento, condição, permissão e efeito a cada operação, inclusive limpeza de branches/evidências e criação de tags |
| P2 | Comparar renderização de assets/fidelity e verificação visual | Preservar proveniência, alpha, valores de pixels, fidelidade e ambiente que não sejam demonstravelmente equivalentes |
| P2 | Estudar reuso de setup e artefatos entre jobs | Demonstrar validade do ambiente e dos dados, preservando isolamento, status exigidos e cobertura negativa |
| Contínua | Registrar tempo e custo por grupo de risco | Distinguir minutos Actions, minutos de build Netlify e provas hospedadas. Medir o antes e o depois em execuções reais |

Essas prioridades são decisões de planejamento. Nenhuma alteração de teste, workflow, proteção, gatilho, branch ou configuração de serviço foi executada nesta auditoria.

### 20.4 Regras para dependência e evidência dinâmica

- Um workflow de higiene que lê refs, PRs, regras e tempo usa estado remoto mutável. Uma observação antiga não comprova o estado atual após um merge ou alteração de refs. Preservar a distinção entre teste do algoritmo, observação real, plano, apply e readback.
- Um preview comprovado por SHA de head pode não representar a árvore de merge, alterações da base ou o ambiente final. Usar a prova adequada ao contrato e verificar ambos quando a mudança afetar a composição.
- Para testes de UI, igualdade de fonte não basta quando compilação, CSSOM, fontes, navegador, viewport ou fixture puderem influenciar. Para P-TOKEN e VIS, resultado do exportador não demonstra renderização no Produto.
- Na falha do catálogo, path desconhecido ou mudança do seletor, manter fallback conservador e diagnósticos até haver uma equivalência validada. A recomendação automática não substitui proteção de branch ou revisão especial.
- O histórico de GAT-01 e GAT-02 deve distinguir inventário estático concluído nas revisões aqui listadas das proteções inacessíveis, execuções reais não verificadas e testes/asserções que ainda precisam de mapeamento.

## 21. Proteções verificáveis e controles adicionais

### 21.1 Evidência da consulta

| Repositório e ref | Observação do endpoint de branch | Limite |
|---|---|---|
| Produto main | 3f79d4ffa7a85231f865fdaf3c0dc3678d82af7f, protected=false | GET protection retorna 403 |
| Produto development | 9e046a7644a1dacdee844f402ef6d03167496b1d, protected=false | GET protection retorna 403 |
| DS main | 7a2e1f36a571248e0b68778acce10e38fe4d760b, protected=false | GET protection retorna 403 |
| DS development | 404 na consulta da branch | Nenhuma branch criada nesta revisão |

Os dois repositórios são públicos. A listagem de rulesets retornou um ruleset ativo por repositório. No Produto, [30108525](https://github.com/EAKerber/MobiliPresenter2D/rules/30108525) cobre tags de recibos de higiene com regras de exclusão e atualização. No DS, [25953910](https://github.com/EAKerber/MobiliPresenter2D_DesignSystem/rules/25953910) cobre tags ds-history/2026-10-27/* com exclusão, non-fast-forward e atualização. Ambos os detalhes retornaram enforcement active e lista de bypass vazia. São proteções de tags, sem evidência de proteção das branches do produto. A listagem não certifica ausência de políticas fora da visibilidade da integração.

O campo protected=false não substitui a leitura completa das regras clássicas, das regras efetivas e de eventuais exceções. A resposta 403 foi Resource not accessible by integration. A documentação do GitHub exige Administration: read para o endpoint de proteção clássica. As permissões reportadas pelo usuário nos metadados do repositório não concedem essa permissão à integração. Não foi tentada ampliação de acesso nem alteração de configuração.

Referências oficiais [proteção de branches](https://docs.github.com/en/rest/branches/branch-protection#get-branch-protection) e [rulesets](https://docs.github.com/en/rest/repos/rules).

### 21.2 Verificação pelo proprietário quando necessária

Na interface Settings > Branches e Settings > Rules > Rulesets de cada repositório, verificar main e development quando existente. Registrar data, ref, regras aplicáveis e exceções, sem segredos. Se houver rulesets herdados, conferir também o escopo aplicável. Registrar requisitos de PR, checks e aplicativo emissor, aprovações, revisão após novos commits, resolução de conversas, restrições de push, force push, exclusão e bypass. A disponibilidade dos controles depende do plano e das permissões. Uma captura ou exportação sanitizada pode preencher o registro. Não solicitar token ao usuário.

Até essa verificação, classificar a proteção efetiva como não comprovada. Continuar testes locais, revisão especial em development e análise de promoção. Não afirmar que o GitHub bloqueará uma operação que ainda não foi verificada. Quando a política depender de proteção efetiva desconhecida, registrar o risco e não promover uma mudança de alto risco com base nessa suposição.

### 21.3 Controles adicionais propostos

| ID | Entrega | Critério |
|---|---|---|
| GAT-10 | Inventário de proteção efetiva por ref | Separar regras clássicas, rulesets, cobertura por padrão, exceções e acesso negado. Registrar fonte e data; não confundir tags com branches |
| GAT-11 | Matriz de checks exigidos e disponíveis | Comparar nomes e emissores dos checks configurados com jobs e resultados reais por SHA, inclusive caminhos filtrados e mudanças de nome |
| GAT-12 | Revisão de efeitos de integração | Antes de integrar, conferir árvore candidata, base atual, workflows de push e fechamento, condições de limpeza, deploys e possibilidades de rollback |
| OPS-07 | Registro de promoção e recuperação | Manter lote, SHA anterior e candidato, evidências, efeito esperado, responsável e reversão por novo commit/PR. Reverter produção somente pelo fluxo autorizado e verificado |
| OPS-08 | Controle de concorrência e orçamento | Registrar consumo conhecido e builds em andamento antes de hospedagem. Reservar margem para builds concorrentes, falhas e atraso de medição. Se o total não for verificável, suspender novos builds opcionais |

Em development, a revisão especial é parte da execução autorizada e deve conferir efeitos e evidências, sem pedir aprovação rotineira. Em main, pedir confirmação para risco significativo, interpretação ambígua de difícil correção ou decisão de direção geral. A política do plano não altera permissões do GitHub. Evitar force push, exclusão e bypass desnecessários. Uma reversão por commit exige considerar migrações e efeitos externos que não sejam reversíveis por Git.

O controle de 300 build minutes por ciclo depende de medição do time inteiro e de acionadores automáticos. Sem acesso ao consumo e aos gatilhos, não há garantia de teto. Preferir testes locais e agrupar hospedagem; se o gate realmente exigir ambiente hospedado, obter medição e margem antes de acionar. Não alterar configurações de deploy ou proteção automaticamente.

### 21.4 Ordem de aplicação

Primeiro obter a evidência disponível e mapear checks e efeitos. Depois corrigir descrições do catálogo advisory e testar sua consistência. Em paralelo, desenvolver a segunda cena e as áreas do Admin com validação local proporcional. Por lote, conferir SHA, alterações concorrentes, resultados e automações antes da integração. As lacunas de proteção permanecem explícitas no relatório de promoção.

## 22. Consolidação para execução

Esta revisão reúne a transição da 0.9, o backlog, a matriz de componentes, os gates e as decisões de operação. O escopo proposto contém 79 IDs únicos, distribuídos abaixo. São resultados planejados e não uma contagem de implementações concluídas.

| Família | IDs | Quantidade |
|---|---|---:|
| Governança | GOV-01 a GOV-09 | 9 |
| Cenas | SCN-01 a SCN-09 | 9 |
| Campanhas | CAM-01 a CAM-10 | 10 |
| Administração | ADM-01 a ADM-08 | 8 |
| Acesso | ACE-01 a ACE-05 | 5 |
| Público | PUB-01 a PUB-06 | 6 |
| Comercial | COM-01 a COM-12 | 12 |
| Operação | OPS-01 a OPS-08 | 8 |
| Gates | GAT-01 a GAT-12 | 12 |
| Total | | 79 |

### 22.1 Decisões registradas

- A 0.9 permanece como linha histórica reconciliada. Seus 125 IDs preservam estados e provas por ambiente. O encerramento documental não certifica todas as capacidades em produção.
- A revisão cobre todo o Admin, os cinco editores existentes, a separação de papéis e escopos no servidor, o contexto público e a operação comercial.
- A segunda cena pode abrir localmente com capacidades limitadas e declaradas. Cada capacidade só é exposta no ambiente pretendido após seus gates. A primeira cena permanece coberta por regressão.
- Componentes e folhas existentes são a primeira referência. Novas abstrações dependem de consumidor real. Os protótipos orientam comportamento e aparência, com validação nos contratos do Produto.
- Development funciona como buffer do Produto e recebe revisão especial sem nova confirmação. Para o Design System, a branch development não existia na consulta. Usar branches de trabalho e seguir a política do repositório, avaliando qualquer criação futura.
- A promoção para main exige análise do lote e dos efeitos automáticos. Consultar Eduardo para risco significativo, interpretação difícil de corrigir, mudança de direção geral ou ação destrutiva que demande autorização. Mudanças claras e de risco administrável podem seguir com os gates aplicáveis.
- A conta Google não foi vinculada ao GitHub. A análise de proteção fica pendente de evidência administrativa quando necessária. As consultas confirmaram apenas regras de tags e indicadores de branch, com os limites da seção 21. Nenhuma promoção deve presumir proteção automática desconhecida.
- Os 300 build minutes mensais são o limite operacional da equipe no plano legado. Medição atual e acionadores externos seguem pendentes. Builds opcionais ficam suspensos sem medição confiável. Testes locais e trabalho independente continuam.

### 22.2 Sequência de execução

1. Fixar refs e reconciliar mudanças concorrentes. Confirmar o fluxo de deploy e o orçamento antes de ações que possam disparar builds. Registrar a visibilidade limitada das proteções.
2. Abrir o recorte local da segunda cena com identidade, contexto, validação e matriz de capacidades. Em paralelo, mapear o Admin completo e os contratos de acesso.
3. Entregar a navegação administrativa reutilizando estilos e componentes. Avançar campanha, hierarquia e preços por contratos consumidos, com fixtures identificadas.
4. Integrar a resolução V5, a publicação e as projeções de acesso. Validar cenários autorizados e negados, troca de cena, vigência e preço ausente.
5. Integrar negociação, documentos e confirmação de venda com revisão e histórico. Cobrir concorrência, privacidade e duplicação.
6. Promover lotes coerentes conforme a política da seção 16. Registrar evidências, efeitos externos e consumo. Usar hospedagem apenas para gates que dependam dela.

A sequência admite execução paralela e entregas parciais conforme as dependências das seções 4 e 14. O fechamento do escopo ainda depende da aprovação de Eduardo. Depois disso, novos requisitos seguem o processo de emenda da seção 10.

### 22.3 Pendências que exigem decisão

As escolhas de produto da seção 8 continuam abertas. Resolver cada uma antes de publicar o comportamento correspondente. As decisões sobre login, permissões, faturamento e regras efetivas dependem de fonte autorizada. A ausência dessa leitura não impede trabalho local ou revisão de baixo risco.

### 22.4 Estado da verificação

A revisão documental utiliza os SHAs registrados e os inventários de workflows vinculados. Os 76 workflows do Produto e os oito do Design System foram examinados estaticamente. A revisão não executou suítes, alterou repositórios ou acionou deploys. A cobertura efetiva das proteções, os resultados atuais dos checks exigidos e os minutos disponíveis ainda precisam de evidência própria. Atualizar esses dados ao iniciar cada lote relevante.

### Registro de integração no Design System

O plano foi incorporado pelo PR #158. O PR #159 executou a revisão e retirada do branch histórico por lote com SHA fixado. O branch operacional foi preservado pelo executor do lote para evitar concorrência com a limpeza automática. A retirada desse branch segue a revisão de integração normal e a verificação de preservação do histórico.
