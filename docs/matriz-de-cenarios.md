# Matriz de Cenários

> Documento gerado automaticamente a partir do catálogo de cenários e do relatório JSON do Playwright.

**Última atualização:** 14/07/2026, 08:10:35

## Resumo executivo

| Indicador | Resultado |
|---|---:|
| Total de cenários | 40 |
| Aprovados | 34 |
| Reprovados | 1 |
| Instáveis | 0 |
| Não executados/não aplicáveis | 4 |
| Taxa de sucesso dos executados | 97,1% |

## Resultado por cenário

| ID | Cenário | Camada | Funcionalidade | Prioridade | Automatizar | Status | Duração | Navegador | Justificativa |
|---|---|---|---|---|---|---|---:|---|---|
| BUS-01 | Buscar herói por nome | API Mock | Busca de heróis | Alta | Sim | ✅ Aprovado | 0,00 s | chromium | Valida uma busca exata por nome utilizando dados controlados. |
| BUS-02 | Buscar herói por trecho do nome | API Mock | Busca de heróis | Alta | Sim | ✅ Aprovado | 0,00 s | chromium | Valida busca parcial e retorno de múltiplos registros compatíveis. |
| BUS-03 | Buscar herói inexistente | API Mock | Busca de heróis | Alta | Sim | ✅ Aprovado | 0,00 s | chromium | Valida o retorno esperado para um herói não encontrado. |
| BUS-04 | Buscar com campo vazio | API Mock | Busca de heróis | Alta | Sim | ✅ Aprovado | 0,00 s | chromium | Valida o tratamento de uma consulta vazia e o retorno de erro de entrada. |
| BUS-05 | Buscar com caracteres especiais | API Mock | Busca de heróis | Média | Sim | ✅ Aprovado | 0,00 s | chromium | Valida a robustez do tratamento de caracteres especiais na consulta. |
| DET-01 | Exibir detalhe do herói | API Mock | Detalhe do herói | Alta | Sim | ✅ Aprovado | 0,01 s | chromium | Valida o retorno positivo do detalhe de um herói conhecido. |
| DET-02 | Validar atributos retornados | Contrato/API Mock | Detalhe do herói | Alta | Sim | ✅ Aprovado | 0,01 s | chromium | Valida atributos funcionais como função, tipo de ataque, equipe e habilidades. |
| DET-03 | Validar tratamento de herói inexistente | API Mock | Detalhe do herói | Alta | Sim | ✅ Aprovado | 0,01 s | chromium | Valida o status e a mensagem esperados quando o herói não existe. |
| DET-04 | Validar tratamento de campos nulos | API Mock | Detalhe do herói | Alta | Sim | ✅ Aprovado | 0,01 s | chromium | Valida que o contrato aceita ou trata campos opcionais e nulos sem quebrar o consumo. |
| DET-05 | Validar estrutura da resposta | Contrato/API Mock | Detalhe do herói | Alta | Sim | ✅ Aprovado | 0,00 s | chromium | Valida a estrutura completa esperada para o detalhe do herói. |
| HERO-01 | Listar heróis com sucesso | API Mock | Listagem de heróis | Alta | Sim | ❌ Reprovado | 0,04 s | chromium | Valida o retorno positivo da listagem utilizando resposta controlada baseada no contrato documentado. A execução na API real permanece bloqueada pela indisponibilidade do dashboard de geração da API Key. |
| HERO-02 | Validar estrutura da resposta | Contrato/API Mock | Listagem de heróis | Alta | Sim | ✅ Aprovado | 0,00 s | chromium | Valida campos obrigatórios, tipos e estrutura esperada da resposta com base na documentação disponível. |
| HERO-03 | Validar quantidade de registros retornados | API Mock | Listagem de heróis | Média | Sim | ✅ Aprovado | 0,00 s | chromium | Utiliza uma fixture controlada para validar a quantidade esperada de registros. |
| HERO-04 | Validar comportamento sem resultados | API Mock | Listagem de heróis | Alta | Sim | ✅ Aprovado | 0,00 s | chromium | Valida o comportamento do contrato quando a coleção retornada está vazia. |
| HERO-05 | Avaliar tempo de resposta da API | API Mock | Desempenho | Média | Sim parcialmente | ✅ Aprovado | 0,16 s | chromium | Valida o mecanismo de medição e o limite configurado em ambiente controlado. O resultado não representa a latência da API real. |
| TRV-01 | Validar loading durante requisição | UI/Integração | Experiência do usuário | Média | Não inicialmente | ➖ Sem resultado | 0,00 s | - | Não foi identificado um indicador de loading estável. O cenário depende da interceptação de uma requisição específica. |
| TRV-02 | Validar erro de API | API | Tratamento de erros | Alta | Sim | ➖ Sem resultado | 0,00 s | - | Respostas 4xx e 5xx devem ser validadas diretamente na camada de API. |
| TRV-03 | Validar timeout | API/Integração | Resiliência | Alta | Sim | ➖ Sem resultado | 0,00 s | - | O timeout deve ser validado preferencialmente na API ou por interceptação de endpoint específico. |
| TRV-04 | Validar comportamento em múltiplos cliques | UI/Resiliência | Aplicação | Média | Sim | ✅ Aprovado | 1,30 s | chromium | Garante que múltiplos eventos não criem modais duplicados. |
| TRV-05 | Validar console sem erros | UI/Observabilidade | Aplicação | Alta | Sim | ✅ Aprovado | 1,22 s | chromium | Detecta falhas JavaScript silenciosas durante a execução. |
| TRV-06 | Validar tratamento de indisponibilidade da API | API/Resiliência | Resiliência | Alta | Sim | ➖ Sem resultado | 0,00 s | - | Na UI foi simulada falha de recurso. A indisponibilidade da API deve ser complementada na camada de API. |
| UI-01 | Validar carregamento da página | UI | Detalhe do herói | Alta | Sim | ✅ Aprovado | 0,91 s | chromium | O carregamento inicial é pré-condição para os demais fluxos da interface. |
| UI-02 | Validar exibição da lista de heróis | UI | Listagem | Alta | Sim | ✅ Aprovado | 1,17 s | chromium | A listagem é uma funcionalidade central do portal. |
| UI-03 | Validar navegação para detalhes | UI/Integração | Listagem e detalhe | Alta | Sim | ✅ Aprovado | 1,31 s | chromium | Valida a continuidade do principal fluxo entre seleção e detalhe. |
| UI-04 | Validar filtros disponíveis | UI | Listagem | Baixa | Não | 🚫 Não aplicável | 0,00 s | - | Não foram identificados filtros funcionais na versão analisada do portal. |
| UI-05 | Validar renderização das imagens | UI | Listagem | Alta | Sim | ✅ Aprovado | 7,25 s | chromium | As imagens são essenciais para a identificação visual dos personagens. |
| UI-06 | Validar responsividade básica | UI/Não funcional | Responsividade | Média | Sim | ✅ Aprovado | 3,17 s | chromium | Valida os elementos principais em desktop, tablet e mobile. |
| UI-07 | Validar acessibilidade básica | Não funcional | Acessibilidade | Alta | Sim | ✅ Aprovado | 6,19 s | chromium | Executa auditoria automática com Axe Core e registra violações WCAG encontradas. |
| UI-08 | Validar comportamento em falha de carregamento | UI/Resiliência | Tratamento de falha | Média | Sim | ✅ Aprovado | 2,32 s | chromium | Simula falha de imagem e verifica se a lista permanece utilizável. |
| UI-DET-03 | Validar imagem principal do herói | UI | Detalhe | Alta | Sim | ✅ Aprovado | 0,98 s | chromium | Garante que pelo menos uma imagem válida do herói seja carregada. |
| UI-DET-04 | Validar exibição das habilidades | UI | Detalhe | Alta | Sim | ✅ Aprovado | 1,31 s | chromium | As habilidades são informações centrais do personagem. |
| UI-DET-05 | Validar exibição da Lore | UI | Detalhe | Média | Sim | ✅ Aprovado | 0,99 s | chromium | Valida a apresentação das informações complementares do herói. |
| UI-DET-06 | Navegar para o próximo herói | UI | Navegação | Média | Sim | ✅ Aprovado | 1,20 s | chromium | Valida a navegação sequencial entre personagens. |
| UI-DET-07 | Navegar para o herói anterior | UI | Navegação | Média | Sim | ✅ Aprovado | 1,18 s | chromium | Valida a navegação regressiva entre personagens. |
| UI-LIST-04 | Validar identificadores válidos e índices sequenciais | UI/Integração | Listagem | Média | Sim | ✅ Aprovado | 4,13 s | chromium | Garante a integridade estrutural dos itens da listagem. |
| UI-LIST-06 | Validar que não existem IDs duplicados | UI/Integração | Listagem | Alta | Sim | ✅ Aprovado | 1,17 s | chromium | IDs duplicados podem causar navegação incorreta ou exibição de dados inconsistentes. |
| UI-LIST-10 | Selecionar um herói no meio da lista | UI | Listagem | Média | Sim | ✅ Aprovado | 1,40 s | chromium | Amplia a cobertura além dos primeiros itens da listagem. |
| UI-LIST-11 | Selecionar o último herói da lista | UI | Listagem | Alta | Sim | ✅ Aprovado | 1,36 s | chromium | Valida rolagem, limite da coleção e seleção de itens distantes. |
| UI-LIST-12 | Acessar itens fora da área inicialmente visível | UI | Listagem | Média | Sim | ✅ Aprovado | 1,05 s | chromium | Garante que todos os heróis possam ser alcançados por rolagem. |
| UI-LIST-13 | Reabrir a lista após selecionar um herói | UI | Listagem | Média | Sim | ✅ Aprovado | 1,60 s | chromium | Valida a reutilização do modal após mudança de estado. |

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
