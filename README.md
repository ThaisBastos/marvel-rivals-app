# 🚀 Marvel Rivals QA Automation Framework

> Framework de automação desenvolvido para o desafio técnico de
> Engenharia de Qualidade, utilizando Playwright + TypeScript.

------------------------------------------------------------------------

# Índice

-   Descrição do Projeto
-   Objetivos
-   Arquitetura
-   Tecnologias
-   Estratégia de Testes
-   Estrutura do Projeto
-   Instalação
-   Execução da Automação
-   Logs e Evidências
-   Atualização da Matriz e Dashboard
-   Como adicionar novos cenários
-   Decisões Técnicas
-   Limitações
-   Próximas Evoluções
-   Uso de IA

------------------------------------------------------------------------

# 1. Descrição do Projeto

Este projeto automatiza os principais fluxos da aplicação Marvel Rivals,
contemplando:

-   Testes UI
-   Testes de API Mock
-   Acessibilidade (Axe)
-   Responsividade
-   Cenários transversais
-   Dashboard Executivo
-   Matriz automática de cenários
-   Plano de Testes
-   Evidências completas de execução

A API oficial exige uma x-api-key. Como o portal para geração da chave
permaneceu indisponível durante o desenvolvimento, os testes de API
foram implementados utilizando mocks baseados na documentação oficial.

------------------------------------------------------------------------

# 2. Objetivos

-   Automatizar fluxos críticos.
-   Garantir rastreabilidade.
-   Demonstrar boas práticas de Engenharia de Qualidade.
-   Gerar documentação automaticamente.
-   Facilitar manutenção e evolução do framework.

------------------------------------------------------------------------

# 3. Arquitetura

``` text
Tests
 ├── UI
 ├── API Mock
 │
 ├── Page Objects
 ├── Components
 ├── Fixtures
 ├── Logger
 │
 ├── Reports
 ├── Dashboard
 └── Matriz
```

------------------------------------------------------------------------

# 4. Tecnologias

  Tecnologia      Finalidade
  --------------- ----------------
  Playwright      Automação UI
  TypeScript      Linguagem
  Node.js         Runtime
  Axe Core        Acessibilidade
  JSON Reporter   Dashboard
  HTML Report     Evidências
  Git             Versionamento

------------------------------------------------------------------------

# 5. Estratégia de Testes

-   UI: fluxos do usuário.
-   API Mock: validação de contratos.
-   Responsividade.
-   Acessibilidade.
-   Cenários transversais.
-   Logs estruturados.
-   Evidências automáticas.

------------------------------------------------------------------------

# 6. Estrutura do Projeto

``` text
tests/
pages/
components/
fixtures/
mocks/
utils/
scripts/
reports/
docs/
```

------------------------------------------------------------------------

# 7. Instalação

## Pré-requisitos

-   Node.js
-   Git
-   VS Code

## Instalar dependências

``` bash
npm install
```

## Instalar navegadores

``` bash
npx playwright install
```

------------------------------------------------------------------------

# 8. Execução da Automação

## Executar toda a suíte

``` bash
npm run test:all
```

## Executar apenas UI

``` bash
npm run test:ui
```

## Executar apenas API Mock

``` bash
npm run test:api:mock
```

## Executar um único cenário

``` bash
npx playwright test -g "UI-02"
```

## Executar um arquivo

``` bash
npx playwright test tests/ui/heroes-list.spec.ts
```

## Abrir relatório HTML

``` bash
npx playwright show-report
```

------------------------------------------------------------------------

# 9. Logs e Evidências

Cada cenário gera automaticamente:

-   execution.log
-   HTML Report
-   JSON Report
-   Screenshot (falhas)
-   Vídeo (falhas)
-   Trace (falhas)
-   Relatórios Axe (quando aplicável)

## Onde encontrar

  Evidência       Local
  --------------- --------------------------------------
  HTML Report     playwright-report/
  JSON Report     reports/
  execution.log   Anexo no HTML Report e test-results/
  Screenshot      test-results/
  Vídeo           test-results/
  Trace           test-results/
  Dashboard       docs/dashboard/
  Matriz          docs/matriz-de-cenarios.md

Exemplo:

``` text
[INFO] ETAPA: Abrindo lista
[INFO] Quantidade encontrada: 38
[WARN] Imagem bloqueada
[INFO] Cenário concluído
```

------------------------------------------------------------------------

# 10. Fluxo de Execução

``` text
Implementar cenário
      ↓
Executar testes
      ↓
Validar HTML Report
      ↓
Validar Logs
      ↓
Gerar Matriz
      ↓
Gerar Dashboard
      ↓
Revisar documentação
      ↓
Commit
      ↓
Push
```

------------------------------------------------------------------------

# 11. Como adicionar um novo cenário

Sempre que um novo cenário for criado, ele deve ser incluído no código da automação e também no catálogo oficial.

## 11.1 Criar o cenário automatizado

Adicione o teste na camada adequada:

- `tests/ui` para cenários de interface;
- `tests/api` para cenários de API ou API Mock;
- `tests/ui/transversal.spec.ts` para comportamentos transversais;
- `tests/ui/accessibility.spec.ts` para acessibilidade;
- `tests/ui/responsiveness.spec.ts` para responsividade.

O ID precisa aparecer no título do teste.

Exemplo:

```typescript
test(
  'UI-LIST-14 - deve fechar a lista de heróis',
  async ({ page, logger }) => {
    logger.step('Abrindo a lista de heróis');

    const heroesPage = new HeroesPage(page);

    await heroesPage.acessar();
    await heroesPage.abrirListaDeHerois();
    await heroesPage.fecharListaDeHerois();

    await expect(
      heroesPage.heroesModal,
    ).not.toBeVisible();

    logger.info('Lista fechada com sucesso');
  },
);
```

## 11.2 Inserir o cenário no catálogo

Abra:

```text
docs/catalogo-cenarios.json
```

Adicione uma entrada utilizando exatamente o mesmo ID do teste:

```json
"UI-LIST-14": {
  "cenario": "Validar fechamento da lista de heróis",
  "camada": "UI",
  "funcionalidade": "Listagem",
  "prioridade": "Média",
  "automatizar": "Sim",
  "situacao": "Implementado",
  "categoria": "Fluxo alternativo",
  "arquivo": "tests/ui/heroes-list.spec.ts",
  "justificativa": "Valida que o usuário consegue fechar a lista e retornar ao detalhe do herói."
}
```

O catálogo contém as informações de planejamento que não existem no relatório técnico do Playwright:

- descrição do cenário;
- camada;
- funcionalidade;
- prioridade;
- decisão de automação;
- situação;
- categoria;
- arquivo;
- justificativa.

O ID do catálogo deve ser idêntico ao ID utilizado no título do teste. Caso contrário, a matriz e o dashboard não conseguirão relacionar o cenário com o resultado da execução.

## 11.3 Validar o catálogo JSON

Após alterar o catálogo, execute:

```powershell
node -e "JSON.parse(require('fs').readFileSync('docs/catalogo-cenarios.json','utf8')); console.log('Catálogo JSON válido')"
```

Resultado esperado:

```text
Catálogo JSON válido
```

Confira:

- vírgulas entre os registros;
- aspas duplas;
- ausência de comentários;
- ausência de vírgula depois do último registro.

## 11.4 Executar o novo cenário

Execute somente o cenário recém-criado:

```powershell
npx playwright test --project=chromium -g "UI-LIST-14"
```

Depois execute o arquivo completo:

```powershell
npx playwright test tests/ui/heroes-list.spec.ts --project=chromium
```

Por fim, execute toda a regressão:

```powershell
npm run test:all
```

## 11.5 Atualizar matriz e dashboard

A execução atualiza:

```text
reports/playwright-results.json
```

Gere novamente a matriz:

```powershell
npm run matrix
```

Depois gere o dashboard:

```powershell
npm run dashboard
```

Ou execute os dois juntos:

```powershell
npm run docs:quality
```

## 11.6 Revisar os resultados

Abra o relatório HTML:

```powershell
npx playwright show-report
```

Confirme:

- status do novo cenário;
- anexo `execution-log`;
- duração;
- navegador;
- erros ou warnings;
- screenshots, vídeos e traces em caso de falha;
- presença do cenário em `docs/matriz-de-cenarios.md`;
- presença do cenário em `reports/quality-dashboard.html`.

## 11.7 Fluxo resumido

```text
Criar o teste
      ↓
Adicionar o mesmo ID ao catalogo-cenarios.json
      ↓
Validar o JSON do catálogo
      ↓
Executar o novo cenário
      ↓
Executar a regressão
      ↓
Gerar matriz
      ↓
Gerar dashboard
      ↓
Revisar logs e evidências
      ↓
Commit
      ↓
Push
```

------------------------------------------------------------------------

# 12. Atualização da Matriz de Cenários

Sempre que um novo cenário for criado ou alterado:

``` bash
npm run matrix
```

A matriz será atualizada a partir do JSON do Playwright.

------------------------------------------------------------------------

# 13. Atualização do Dashboard

Após executar os testes:

``` bash
npm run dashboard
```

O dashboard consolida automaticamente os resultados da execução.

------------------------------------------------------------------------

# 14. Decisões Técnicas

-   Page Object Model.
-   Componentização.
-   Logger estruturado.
-   API Mock baseada na documentação oficial.
-   Dashboard automático.
-   Matriz automática.
-   HTML Report do Playwright.
-   Axe Core para acessibilidade.

------------------------------------------------------------------------

# 15. Limitações

  -----------------------------------------------------------------------
  Item                    Observação
  ----------------------- -----------------------------------------------
  API Real                Não utilizada devido à indisponibilidade da
                          geração da API Key

  Performance             Validada apenas em Mock

  Mobile                  Viewports simuladas

  Cross Browser           Foco principal em Chromium
  -----------------------------------------------------------------------

------------------------------------------------------------------------

# 16. Próximas Evoluções

-   GitHub Actions
-   Docker
-   Integração com API Real
-   Testes Visuais
-   Mutation Testing
-   Performance Real
-   Integração Jira

------------------------------------------------------------------------

# 17. Uso de IA

A IA foi utilizada como apoio para:

-   brainstorming de cenários;
-   revisão de código;
-   melhoria da documentação;
-   organização da arquitetura;
-   geração do plano de testes;
-   apoio na criação da matriz e dashboard.

Todas as implementações foram revisadas e validadas manualmente.


------------------------------------------------------------------------

## Licença

Projeto desenvolvido exclusivamente para fins de avaliação técnica e
demonstração de conhecimentos em Engenharia de Qualidade.