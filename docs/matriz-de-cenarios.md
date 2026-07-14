# Matriz de Cenários

> Documento gerado automaticamente a partir do catálogo de cenários e do relatório JSON do Playwright.  
> Os critérios de aceitação são lidos do campo criteriosAceitacao em docs/catalogo-cenarios.json.

**Última atualização:** 14/07/2026, 11:54:16

## Resumo executivo

| Indicador | Resultado |
|---|---:|
| Total de cenários | 40 |
| Aprovados | 1 |
| Reprovados | 0 |
| Instáveis | 0 |
| Não executados/não aplicáveis | 38 |
| Taxa de sucesso dos executados | 100,0% |

## Resultado por cenário

| ID | Cenário | Critérios de Aceitação / Asserts | Camada | Funcionalidade | Prioridade | Automatizar | Situação | Status da Execução | Duração | Navegador | Justificativa |
|---|---|---|---|---|---|---|---|---|---:|---|---|
| BUS-01 | Buscar herói por nome | • Status igual a 200<br>• A busca deve retornar exatamente um herói<br>• O nome retornado deve ser Iron Man | API Mock | Busca de heróis | Alta | Sim | Implementado em mock | ➖ Sem resultado | 0,00 s | - | Valida uma busca exata por nome utilizando dados controlados. |
| BUS-02 | Buscar herói por trecho do nome | • Status igual a 200<br>• A busca parcial deve retornar dois heróis<br>• Todos os nomes devem conter Black | API Mock | Busca de heróis | Alta | Sim | Implementado em mock | ➖ Sem resultado | 0,00 s | - | Valida busca parcial e retorno de múltiplos registros compatíveis. |
| BUS-03 | Buscar herói inexistente | • Status igual a 404<br>• Coleção heroes vazia<br>• Mensagem igual a Hero not found | API Mock | Busca de heróis | Alta | Sim | Implementado em mock | ➖ Sem resultado | 0,00 s | - | Valida o retorno esperado para um herói não encontrado. |
| BUS-04 | Buscar com campo vazio | • Status igual a 400<br>• Coleção heroes vazia<br>• Mensagem igual a Search query is required | API Mock | Busca de heróis | Alta | Sim | Implementado em mock | ➖ Sem resultado | 0,00 s | - | Valida o tratamento de uma consulta vazia e o retorno de erro de entrada. |
| BUS-05 | Buscar com caracteres especiais | • Status igual a 404<br>• Coleção heroes vazia | API Mock | Busca de heróis | Média | Sim | Implementado em mock | ➖ Sem resultado | 0,00 s | - | Valida a robustez do tratamento de caracteres especiais na consulta. |
| DET-01 | Exibir detalhe do herói | • Status igual a 200<br>• ID igual a hero_001<br>• Nome igual a Iron Man<br>• Nome real igual a Tony Stark | API Mock | Detalhe do herói | Alta | Sim | Implementado em mock | ➖ Sem resultado | 0,00 s | - | Valida o retorno positivo do detalhe de um herói conhecido. |
| DET-02 | Validar atributos retornados | • Status igual a 200<br>• Role, attack_type e team devem estar preenchidos<br>• abilities deve possuir pelo menos um item<br>• A primeira habilidade deve conter os campos obrigatórios | Contrato/API Mock | Detalhe do herói | Alta | Sim | Implementado em mock | ➖ Sem resultado | 0,00 s | - | Valida atributos funcionais como função, tipo de ataque, equipe e habilidades. |
| DET-03 | Validar tratamento de herói inexistente | • Status igual a 404<br>• Campo status igual a error<br>• Mensagem igual a Hero not found | API Mock | Detalhe do herói | Alta | Sim | Implementado em mock | ➖ Sem resultado | 0,00 s | - | Valida o status e a mensagem esperados quando o herói não existe. |
| DET-04 | Validar tratamento de campos nulos | • Status igual a 200<br>• real_name, bio e lore devem aceitar null<br>• transformation_id deve aceitar null | API Mock | Detalhe do herói | Alta | Sim | Implementado em mock | ➖ Sem resultado | 0,00 s | - | Valida que o contrato aceita ou trata campos opcionais e nulos sem quebrar o consumo. |
| DET-05 | Validar estrutura da resposta | • Status igual a 200<br>• A resposta deve conter os campos obrigatórios do contrato<br>• Campos de coleção devem ser arrays<br>• Campos estruturados devem ser objetos | Contrato/API Mock | Detalhe do herói | Alta | Sim | Implementado em mock | ➖ Sem resultado | 0,00 s | - | Valida a estrutura completa esperada para o detalhe do herói. |
| HERO-01 | Listar heróis com sucesso | • Status igual a 200<br>• Campo status igual a success<br>• Coleção heroes com pelo menos um registro | API Mock | Listagem de heróis | Alta | Sim | Implementado em mock | ➖ Sem resultado | 0,00 s | - | Valida o retorno positivo da listagem utilizando resposta controlada baseada no contrato documentado. A execução na API real permanece bloqueada pela indisponibilidade do dashboard de geração da API Key. |
| HERO-02 | Validar estrutura da resposta | • A resposta deve conter status e heroes<br>• Cada herói deve conter id, name, alias, role, abilities e imageUrl<br>• Cada habilidade deve conter ability_name, cooldown e description | Contrato/API Mock | Listagem de heróis | Alta | Sim | Implementado em mock | ➖ Sem resultado | 0,00 s | - | Valida campos obrigatórios, tipos e estrutura esperada da resposta com base na documentação disponível. |
| HERO-03 | Validar quantidade de registros retornados | • A quantidade retornada deve ser igual à quantidade esperada na fixture | API Mock | Listagem de heróis | Média | Sim | Implementado em mock | ➖ Sem resultado | 0,00 s | - | Utiliza uma fixture controlada para validar a quantidade esperada de registros. |
| HERO-04 | Validar comportamento sem resultados | • Status igual a 200<br>• Campo status igual a success<br>• Coleção heroes vazia | API Mock | Listagem de heróis | Alta | Sim | Implementado em mock | ➖ Sem resultado | 0,00 s | - | Valida o comportamento do contrato quando a coleção retornada está vazia. |
| HERO-05 | Avaliar tempo de resposta da API | • Status igual a 200<br>• Tempo de resposta do mock menor que 1000 ms | API Mock | Desempenho | Média | Sim parcialmente | Implementado em mock | ➖ Sem resultado | 0,00 s | - | Valida o mecanismo de medição e o limite configurado em ambiente controlado. O resultado não representa a latência da API real. |
| TRV-01 | Validar loading durante requisição | • O loading deve ser exibido durante a requisição<br>• O loading deve desaparecer após a conclusão | UI/Integração | Experiência do usuário | Média | Não inicialmente | Candidato futuro | ➖ Sem resultado | 0,00 s | - | Não foi identificado um indicador de loading estável. O cenário depende da interceptação de uma requisição específica. |
| TRV-02 | Validar erro de API | • A resposta de erro deve ser tratada<br>• Status e mensagem devem ser registrados<br>• A aplicação não deve quebrar silenciosamente | API | Tratamento de erros | Alta | Sim | Pendente de API | ➖ Sem resultado | 0,00 s | - | Respostas 4xx e 5xx devem ser validadas diretamente na camada de API. |
| TRV-03 | Validar timeout | • O timeout deve ser detectado<br>• A falha deve gerar evidência | API/Integração | Resiliência | Alta | Sim | Pendente | ➖ Sem resultado | 0,00 s | - | O timeout deve ser validado preferencialmente na API ou por interceptação de endpoint específico. |
| TRV-04 | Validar comportamento em múltiplos cliques | • Múltiplos cliques devem abrir apenas um modal<br>• Deve existir exatamente um modal ativo | UI/Resiliência | Aplicação | Média | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | Garante que múltiplos eventos não criem modais duplicados. |
| TRV-05 | Validar console sem erros | • Nenhum console.error deve ser registrado<br>• Nenhum erro JavaScript não tratado deve ocorrer | UI/Observabilidade | Aplicação | Alta | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | Detecta falhas JavaScript silenciosas durante a execução. |
| TRV-06 | Validar tratamento de indisponibilidade da API | • A indisponibilidade deve ser detectada<br>• A aplicação deve permanecer utilizável quando aplicável<br>• A falha deve gerar evidências | API/Resiliência | Resiliência | Alta | Sim | Parcialmente implementado | ➖ Sem resultado | 0,00 s | - | Na UI foi simulada falha de recurso. A indisponibilidade da API deve ser complementada na camada de API. |
| UI-01 | Validar carregamento da página | • A página deve carregar sem erro bloqueante<br>• A área de detalhes deve estar visível<br>• As informações principais do herói devem ser exibidas | UI | Detalhe do herói | Alta | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | O carregamento inicial é pré-condição para os demais fluxos da interface. |
| UI-02 | Validar exibição da lista de heróis | • O modal de seleção deve estar visível<br>• A lista deve conter pelo menos um herói | UI | Listagem | Alta | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | A listagem é uma funcionalidade central do portal. |
| UI-03 | Validar navegação para detalhes | • O herói selecionado deve abrir o detalhe<br>• A URL deve refletir o herói selecionado<br>• O nome do herói deve estar visível | UI/Integração | Listagem e detalhe | Alta | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | Valida a continuidade do principal fluxo entre seleção e detalhe. |
| UI-04 | Validar filtros disponíveis | • Filtros funcionais devem estar disponíveis<br>• A listagem deve refletir o filtro aplicado | UI | Listagem | Baixa | Não | Não aplicável | 🚫 Não aplicável | 0,00 s | - | Não foram identificados filtros funcionais na versão analisada do portal. |
| UI-05 | Validar renderização das imagens | • As imagens devem possuir src<br>• As imagens devem concluir o carregamento<br>• naturalWidth deve ser maior que zero | UI | Listagem | Alta | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | As imagens são essenciais para a identificação visual dos personagens. |
| UI-06 | Validar responsividade básica | • A área principal deve permanecer visível<br>• O botão More Heroes deve permanecer visível<br>• Os elementos principais devem estar utilizáveis nas três viewports | UI/Não funcional | Responsividade | Média | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | Valida os elementos principais em desktop, tablet e mobile. |
| UI-07 | Validar acessibilidade básica | • A auditoria deve ser executada pelo Axe Core<br>• O resultado deve possuir estrutura válida<br>• As violações devem ser registradas como evidência | Não funcional | Acessibilidade | Alta | Sim | Implementado com achados | ✅ Aprovado | 2,38 s | chromium | Executa auditoria automática com Axe Core e registra violações WCAG encontradas. |
| UI-08 | Validar comportamento em falha de carregamento | • Uma falha controlada de imagem deve ser simulada<br>• O modal deve continuar visível<br>• A lista deve continuar utilizável | UI/Resiliência | Tratamento de falha | Média | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | Simula falha de imagem e verifica se a lista permanece utilizável. |
| UI-DET-03 | Validar imagem principal do herói | • A imagem principal deve concluir o carregamento<br>• A dimensão natural deve ser maior que zero | UI | Detalhe | Alta | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | Garante que pelo menos uma imagem válida do herói seja carregada. |
| UI-DET-04 | Validar exibição das habilidades | • O botão de habilidades deve responder<br>• A seção deve ficar visível<br>• Título e conteúdo devem ser exibidos | UI | Detalhe | Alta | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | As habilidades são informações centrais do personagem. |
| UI-DET-05 | Validar exibição da Lore | • O botão de Lore deve responder<br>• A seção deve ficar visível<br>• O conteúdo da história deve ser exibido | UI | Detalhe | Média | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | Valida a apresentação das informações complementares do herói. |
| UI-DET-06 | Navegar para o próximo herói | • A ação de próximo deve alterar o herói<br>• A navegação deve concluir sem erro | UI | Navegação | Média | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | Valida a navegação sequencial entre personagens. |
| UI-DET-07 | Navegar para o herói anterior | • A ação de anterior deve alterar o herói<br>• A navegação deve concluir sem erro | UI | Navegação | Média | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | Valida a navegação regressiva entre personagens. |
| UI-LIST-04 | Validar identificadores válidos e índices sequenciais | • Todos os itens devem possuir data-id válido<br>• Todos os itens devem possuir data-index válido<br>• Os índices devem ser sequenciais | UI/Integração | Listagem | Média | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | Garante a integridade estrutural dos itens da listagem. |
| UI-LIST-06 | Validar que não existem IDs duplicados | • A quantidade de IDs únicos deve ser igual à quantidade total de IDs | UI/Integração | Listagem | Alta | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | IDs duplicados podem causar navegação incorreta ou exibição de dados inconsistentes. |
| UI-LIST-10 | Selecionar um herói no meio da lista | • Um herói no meio da lista deve ser selecionável<br>• O detalhe do herói deve ser exibido | UI | Listagem | Média | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | Amplia a cobertura além dos primeiros itens da listagem. |
| UI-LIST-11 | Selecionar o último herói da lista | • O último herói deve ser alcançável<br>• O último herói deve ser selecionável<br>• O detalhe deve ser exibido | UI | Listagem | Alta | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | Valida rolagem, limite da coleção e seleção de itens distantes. |
| UI-LIST-12 | Acessar itens fora da área inicialmente visível | • O último item deve ser alcançado por rolagem<br>• O item deve ficar visível após o scroll | UI | Listagem | Média | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | Garante que todos os heróis possam ser alcançados por rolagem. |
| UI-LIST-13 | Reabrir a lista após selecionar um herói | • A lista deve poder ser aberta novamente<br>• O modal deve ficar visível após a reabertura | UI | Listagem | Média | Sim | Implementado | ➖ Sem resultado | 0,00 s | - | Valida a reutilização do modal após mudança de estado. |

## Legenda

- ✅ **Aprovado:** cenário executado com sucesso.
- ❌ **Reprovado:** pelo menos uma execução falhou.
- ⚠️ **Instável:** cenário apresentou timeout, interrupção ou comportamento flutuante.
- ⏭️ **Não executado:** teste identificado, mas não executado.
- 🚫 **Não aplicável:** funcionalidade não encontrada ou cenário não aplicável ao portal.
- ➖ **Sem resultado:** cenário cadastrado, mas ausente no último relatório.

---

Este arquivo não deve ser atualizado manualmente.  
Altere o catálogo em `docs/catalogo-cenarios.json` e execute novamente o gerador.
