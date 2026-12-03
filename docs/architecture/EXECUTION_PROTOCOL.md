# Protocolo geral de execução — v1

Autoridade: emenda metodológica autorizada pelo proprietário em 03/12/2026. Aplica-se ao MobiliPresenter2D e ao Design System, aos programas atuais e futuros. No v0.9 complementa o [Plano Diretor consolidado](MOBILIPRESENTER2D_PLANO_DIRETOR_CONSOLIDADO_v0.9.md) sem alterar seu blob, Anexo A, 125 IDs, decisões homologadas, contratos ou DoD. Conflitos materiais de intenção ou autoridade exigem reconciliação explícita; segurança e políticas de integração existentes permanecem vigentes.

## 1. Unidade de integração, não de raciocínio

Trabalhar em pequenos commits e investigações, mas integrar por menor unidade **coesa de conclusão**: implementação, testes, atualização semântica do registro e evidência disponível no mesmo pacote. Agrupar obrigações/IDs com intenção, consumidores, contratos e gates compartilhados; evitar PR por asserção ou PR de documentação que apenas registra a PR anterior. Usar draft cumulativa quando útil; realizar checkpoints menores sem multiplicar integrações. Não impor número mínimo/máximo de linhas ou IDs.

Separar somente por razão concreta: risco/rollback distintos, autoridade, dependência que exija integração prévia, bloqueio externo, conflito concorrente ou prova isolada necessária. Registrar a razão na PR, sem formulário adicional. Provas pós-merge permanecem no recibo/artefato original; associá-las ao próximo pacote pertinente, salvo necessidade de fechamento, segurança ou autoridade imediata.

## 2. Planejar de trás para frente

Antes de implementar, identificar resultado pretendido, obrigações de aceitação, consumidores/contratos, evidências reaproveitáveis, lacunas reais e conjunto mínimo suficiente de ações e provas. Preferir pacotes que fechem obrigações ou desbloqueiem dependências pelo menor esforço marginal; não otimizar contagem de PRs ou IDs ignorando risco, trabalho necessário ou prioridade de produto. Usar M2D Operations para fatos e sugestões, agente para julgamento semântico. Evitar inventar dependências por afinidade textual.

Preferir duas ou três frentes coesas ativas por agente; exceções por trabalho independente que reduza caminho crítico ou bloqueio externo. Bloqueio de uma frente não bloqueia outras. Coordenar trabalho concorrente sem sobrescrever alterações. Encerrar quando o DoD pertinente estiver provado; investigar defeitos concretos e incerteza material, não generalizações especulativas. Refinamentos opcionais ficam fora do caminho crítico.

## 3. Evidência e estado

Separar implementação, reconciliação, integração, validação e publicação. Um item não revisado não equivale a não implementado; reconhecimento do escopo não equivale a DoD. Usar o registro canônico do programa para decisões e lacunas duráveis; manter estados compatíveis com seu schema, justificativas de não aplicabilidade e critérios restantes explícitos em nextAction/recorte correspondente. Se o registro divergir das provas, reconciliar o estado em vez de rebaixar o DoD.

Uma prova pode atender várias obrigações mediante análise de asserções, escopo, consumidores, contexto, identidade dos inputs e limites. Identidade de blobs não prova cobertura, execução ou suficiência semântica. Se inputs relevantes não estiverem declarados, a aplicabilidade é desconhecida. Preservar exigência de SHA exato para gates que a exigem, publicação, segurança e higiene. Não dispensar gates obrigatórios por similaridade, heurística ou sugestão da ferramenta.

Derivar inventários de Git/CI sob demanda; não criar snapshots permanentes apenas porque HEAD mudou. Persistir intenção, decisões, disposições, exceções, referências duráveis e prova não recuperável. Artefatos temporários exigem retenção apropriada quando forem a única prova. Mudança documental não invalida automaticamente uma prova funcional de escopo suficiente, nem constitui autorização de reaproveitamento.

## 4. Validação e integração

Reutilizar gates e fixtures existentes; agrupar testes compatíveis do mesmo pacote e cenários hospedados quando contexto e isolamento permitirem. Não alterar thresholds, reduzir cobertura relevante, escrever dados de produção ou promover sem autoridade. Distinguir local/sintético, integração, hospedado e publicado. Manter Product main estável, development buffer e promoções seletivas com provas; DS main é autoridade permanente. Preservar Branch Hygiene vNext, autorização vigente, leases, readback, soft caps e recibos. Não limpar por contagem.

## 5. Backlogs futuros

O protocolo é permanente; cada programa fornece sua própria fonte de objetivos, critérios, decisões e estado. O v0.9 usa o registro dos 125 IDs; seu alvo flexível de duas semanas é específico do programa e não modifica critérios de qualidade. Ao terminar, arquivar o estado de execução, preservar contratos e decisões como autoridade vigente e usar demandas futuras (issue, especificação ou outro backlog aprovado) como novos objetivos. Não reauditar os 125 automaticamente. Alterações de contrato exigem decisão explícita e atualização das provas impactadas; guardar proveniência do contrato substituído.

Ferramentas observam e normalizam fontes, sugerem candidatos, agrupamentos e reaproveitamento por escopo, sem decidir prioridade definitiva, equivalência semântica, suficiência, merges ou estado. Usar adaptadores mínimos para fontes concretas, sem duplicar backlog/registro, nem introduzir infraestrutura universal antes da necessidade.

## 6. Adoção e verificação

Medir pacotes efetivamente concluídos, obrigações fechadas, PRs por pacote, repetição evitável de gates, reutilização de provas, regressões e retrabalho. Não usar volume de documentação como progresso. Caso de referência: Product #871–882 (seis recortes de CMP-017, cada teste seguido de registro) deve ser tratado como oportunidade de pacote compartilhado, sem eliminar as asserções. Aplicar a política imediatamente após integração; melhorias automáticas consultivas não são pré-requisito para usar o método. Rever após alguns pacotes reais e ampliar automação só com benefício demonstrado.
