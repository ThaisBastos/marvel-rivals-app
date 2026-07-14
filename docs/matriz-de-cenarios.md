# Matriz de Cenários

> Documento gerado automaticamente a partir do catálogo de cenários e do relatório JSON do Playwright.

**Última atualização:** 14/07/2026, 01:45:49

## Resumo executivo

| Indicador | Resultado |
|---|---:|
| Total de cenários | 26 |
| Aprovados | 20 |
| Reprovados | 1 |
| Instáveis | 0 |
| Não executados/não aplicáveis | 4 |
| Taxa de sucesso dos executados | 95,2% |

## Resultado por cenário

| ID | Cenário | Camada | Funcionalidade | Prioridade | Automatizar | Status | Duração | Navegador | Justificativa |
|---|---|---|---|---|---|---|---:|---|---|
| HERO-01 | HERO-01 - deve listar heróis com sucesso | Não informada | Não informada | Não informada | Não informado | ❌ Reprovado | 0,02 s | chromium | Cadastrar justificativa no catálogo. |
| TRV-01 | Validar loading durante requisição | UI/Integração | Experiência do usuário | Média | Não inicialmente | ➖ Sem resultado | 0,00 s | - | Não foi identificado um indicador de loading estável. O cenário depende da interceptação de uma requisição específica. |
| TRV-02 | Validar erro de API | API | Tratamento de erros | Alta | Sim | ➖ Sem resultado | 0,00 s | - | Respostas 4xx e 5xx devem ser validadas diretamente na camada de API. |
| TRV-03 | Validar timeout | API/Integração | Resiliência | Alta | Sim | ➖ Sem resultado | 0,00 s | - | O timeout deve ser validado preferencialmente na API ou por interceptação de endpoint específico. |
| TRV-04 | Validar comportamento em múltiplos cliques | UI/Resiliência | Aplicação | Média | Sim | ✅ Aprovado | 0,72 s | chromium | Garante que múltiplos eventos não criem modais duplicados. |
| TRV-05 | Validar console sem erros | UI/Observabilidade | Aplicação | Alta | Sim | ✅ Aprovado | 0,80 s | chromium | Detecta falhas JavaScript silenciosas durante a execução. |
| TRV-06 | Validar tratamento de indisponibilidade da API | API/Resiliência | Resiliência | Alta | Sim | ➖ Sem resultado | 0,00 s | - | Na UI foi simulada falha de recurso. A indisponibilidade da API deve ser complementada na camada de API. |
| UI-01 | Validar carregamento da página | UI | Detalhe do herói | Alta | Sim | ✅ Aprovado | 0,63 s | chromium | O carregamento inicial é pré-condição para os demais fluxos da interface. |
| UI-02 | Validar exibição da lista de heróis | UI | Listagem | Alta | Sim | ✅ Aprovado | 0,63 s | chromium | A listagem é uma funcionalidade central do portal. |
| UI-03 | Validar navegação para detalhes | UI/Integração | Listagem e detalhe | Alta | Sim | ✅ Aprovado | 0,65 s | chromium | Valida a continuidade do principal fluxo entre seleção e detalhe. |
| UI-04 | Validar filtros disponíveis | UI | Listagem | Baixa | Não | 🚫 Não aplicável | 0,00 s | - | Não foram identificados filtros funcionais na versão analisada do portal. |
| UI-05 | Validar renderização das imagens | UI | Listagem | Alta | Sim | ✅ Aprovado | 3,82 s | chromium | As imagens são essenciais para a identificação visual dos personagens. |
| UI-06 | Validar responsividade básica | UI/Não funcional | Responsividade | Média | Sim | ✅ Aprovado | 2,04 s | chromium | Valida os elementos principais em desktop, tablet e mobile. |
| UI-07 | Validar acessibilidade básica | Não funcional | Acessibilidade | Alta | Sim | ✅ Aprovado | 4,21 s | chromium | Executa auditoria automática com Axe Core e registra violações WCAG encontradas. |
| UI-08 | Validar comportamento em falha de carregamento | UI/Resiliência | Tratamento de falha | Média | Sim | ✅ Aprovado | 0,87 s | chromium | Simula falha de imagem e verifica se a lista permanece utilizável. |
| UI-DET-03 | Validar imagem principal do herói | UI | Detalhe | Alta | Sim | ✅ Aprovado | 0,36 s | chromium | Garante que pelo menos uma imagem válida do herói seja carregada. |
| UI-DET-04 | Validar exibição das habilidades | UI | Detalhe | Alta | Sim | ✅ Aprovado | 0,56 s | chromium | As habilidades são informações centrais do personagem. |
| UI-DET-05 | Validar exibição da Lore | UI | Detalhe | Média | Sim | ✅ Aprovado | 0,57 s | chromium | Valida a apresentação das informações complementares do herói. |
| UI-DET-06 | Navegar para o próximo herói | UI | Navegação | Média | Sim | ✅ Aprovado | 0,58 s | chromium | Valida a navegação sequencial entre personagens. |
| UI-DET-07 | Navegar para o herói anterior | UI | Navegação | Média | Sim | ✅ Aprovado | 0,54 s | chromium | Valida a navegação regressiva entre personagens. |
| UI-LIST-04 | Validar identificadores válidos e índices sequenciais | UI/Integração | Listagem | Média | Sim | ✅ Aprovado | 1,59 s | chromium | Garante a integridade estrutural dos itens da listagem. |
| UI-LIST-06 | Validar que não existem IDs duplicados | UI/Integração | Listagem | Alta | Sim | ✅ Aprovado | 0,51 s | chromium | IDs duplicados podem causar navegação incorreta ou exibição de dados inconsistentes. |
| UI-LIST-10 | Selecionar um herói no meio da lista | UI | Listagem | Média | Sim | ✅ Aprovado | 0,68 s | chromium | Amplia a cobertura além dos primeiros itens da listagem. |
| UI-LIST-11 | Selecionar o último herói da lista | UI | Listagem | Alta | Sim | ✅ Aprovado | 0,61 s | chromium | Valida rolagem, limite da coleção e seleção de itens distantes. |
| UI-LIST-12 | Acessar itens fora da área inicialmente visível | UI | Listagem | Média | Sim | ✅ Aprovado | 0,52 s | chromium | Garante que todos os heróis possam ser alcançados por rolagem. |
| UI-LIST-13 | Reabrir a lista após selecionar um herói | UI | Listagem | Média | Sim | ✅ Aprovado | 0,76 s | chromium | Valida a reutilização do modal após mudança de estado. |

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
