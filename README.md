# ▶️ Como executar a automação

## 1. Pré-requisitos

Antes de executar o projeto, é necessário possuir:

- Node.js 20 ou superior;
- npm;
- Git;
- navegadores do Playwright;
- Visual Studio Code, opcionalmente com a extensão oficial Playwright Test for VS Code.

Confirme as instalações:

```powershell
node --version
npm --version
git --version
```

---

## 2. Clonar o repositório

```powershell
git clone URL_DO_REPOSITORIO
```

Acesse a pasta:

```powershell
cd marvel-rivals-app
```

---

## 3. Instalar as dependências

```powershell
npm install
```

Instale os navegadores utilizados pelo Playwright:

```powershell
npx playwright install
```

Para instalar apenas o Chromium:

```powershell
npx playwright install chromium
```

---

## Testes de API e estratégia de mocks

A documentação da Marvel Rivals API exige autenticação por meio do cabeçalho `x-api-key`.

Durante o desenvolvimento, o dashboard oficial de geração da chave permaneceu indisponível, impedindo a execução dos testes autenticados contra o ambiente real.

Como mitigação, foram implementados mocks baseados nos contratos documentados para os seguintes grupos:

- `HERO-01` a `HERO-05`;
- `BUS-01` a `BUS-05`;
- `DET-01` a `DET-05`.

Os testes mockados permitem validar estrutura, regras, respostas vazias, erros, campos nulos e buscas com dados controlados.

Essa abordagem não substitui a validação da API real. Os cenários reais permanecem condicionados à obtenção de uma API Key válida.

Para executar os testes mockados:

```powershell
npm run test:api:mock


# 🧪 Execução dos testes

## Executar toda a suíte

```powershell
npm test
```

Esse comando pode executar todos os projetos configurados no Playwright:

- Chromium;
- Firefox;
- WebKit.

Durante o desenvolvimento, recomenda-se utilizar somente o Chromium para reduzir o tempo de execução.

---

## Executar todos os testes de UI no Chromium

```powershell
npm run test:ui
```

Comando equivalente:

```powershell
npx playwright test tests/ui --project=chromium
```

---

## Executar com o navegador visível

```powershell
npm run test:headed
```

Ou:

```powershell
npx playwright test tests/ui --project=chromium --headed
```

Mesmo em modo visual, o navegador é fechado automaticamente ao final de cada cenário. Esse comportamento garante o isolamento entre os testes.

---

## Executar apenas um arquivo

Lista de heróis:

```powershell
npx playwright test tests/ui/heroes-list.spec.ts --project=chromium
```

Detalhes do herói:

```powershell
npx playwright test tests/ui/hero-details.spec.ts --project=chromium
```

Responsividade:

```powershell
npx playwright test tests/ui/responsiveness.spec.ts --project=chromium
```

Acessibilidade:

```powershell
npx playwright test tests/ui/accessibility.spec.ts --project=chromium
```

Cenários transversais:

```powershell
npx playwright test tests/ui/transversal.spec.ts --project=chromium
```

---

## Executar somente um cenário

Utilize o ID ou uma parte do nome do teste:

```powershell
npx playwright test --project=chromium -g "UI-02"
```

Exemplo:

```powershell
npx playwright test tests/ui/heroes-list.spec.ts --project=chromium -g "deve exibir a lista"
```

---

## Executar um cenário pelo número da linha

```powershell
npx playwright test tests/ui/heroes-list.spec.ts:20 --project=chromium
```

O Playwright executará o teste localizado próximo à linha informada.

---

## Executar os testes um por vez

```powershell
npx playwright test tests/ui --project=chromium --workers=1
```

Para acompanhar no navegador:

```powershell
npx playwright test tests/ui --project=chromium --workers=1 --headed
```

---

## Executar pela aba Testing do VS Code

Com a extensão **Playwright Test for VS Code** instalada:

1. abra a aba `Testing`;
2. expanda o projeto `chromium`;
3. localize o arquivo e o cenário;
4. clique no ícone `▶` para executar;
5. clique em `Debug Test` para depurar.

Essa é a opção recomendada durante o desenvolvimento e correção de cenários individuais.

---

# 🐞 Como debugar os testes

## Executar em modo debug

```powershell
npm run test:debug
```

Ou:

```powershell
npx playwright test tests/ui/heroes-list.spec.ts --project=chromium --debug
```

Para debugar somente um teste:

```powershell
npx playwright test tests/ui/heroes-list.spec.ts --project=chromium --debug -g "UI-02"
```

O Playwright Inspector permite:

- avançar linha por linha;
- visualizar os locators;
- inspecionar elementos;
- analisar console e rede;
- acompanhar cada ação executada.

---

## Executar no UI Mode

```powershell
npx playwright test --ui
```

O UI Mode permite selecionar um teste, analisar a linha do tempo e visualizar as ações executadas.

---

## Pausar temporariamente um teste

Durante uma investigação, pode ser utilizado:

```typescript
await page.pause();
```

Esse comando deve ser removido antes do commit.

Também devem ser removidos antes da entrega:

```typescript
test.only(...)
test.skip(...)
```

quando não houver justificativa documentada.

---

# ➕ Como incluir um novo cenário automatizado

## 1. Identificar a camada adequada

Antes de implementar, avalie onde o cenário deve ser testado:

| Camada | Utilização |
|---|---|
| API | Contratos, respostas HTTP, regras, erros e desempenho |
| Integração | Consistência entre dados, IDs e transições |
| UI | Fluxos críticos e experiência do usuário |
| Não funcional | Acessibilidade, responsividade e resiliência |

Um cenário não deve ser automatizado na UI quando puder ser validado de forma mais rápida e estável na API.

---

## 2. Definir um identificador

Utilize o padrão correspondente:

```text
UI-XX
UI-LIST-XX
UI-DET-XX
TRV-XX
HERO-XX
BUS-XX
DET-XX
```

Exemplo:

```text
UI-LIST-14
```

O ID precisa aparecer no título do teste para que os relatórios automáticos façam a correlação.

---

## 3. Adicionar o teste ao arquivo adequado

Exemplo em:

```text
tests/ui/heroes-list.spec.ts
```

```typescript
test(
  'UI-LIST-14 - deve fechar a lista de heróis',
  async ({ page }) => {
    const heroesPage = new HeroesPage(page);

    await heroesPage.acessar();
    await heroesPage.abrirListaDeHerois();

    await heroesPage.fecharListaDeHerois();

    await expect(heroesPage.heroesModal).not.toBeVisible();
  },
);
```

---

## 4. Encapsular interações no Page Object

A lógica de interação não deve permanecer diretamente no teste.

Exemplo em:

```text
pages/HeroesPage.ts
```

```typescript
async fecharListaDeHerois(): Promise<void> {
  await this.closeButton.dispatchEvent('click');

  await expect(this.heroesModal).not.toBeVisible({
    timeout: 15_000,
  });
}
```

O teste deve conter principalmente:

- preparação;
- execução do fluxo;
- asserts relacionados ao comportamento esperado.

Seletores e detalhes de interação devem ficar nos Page Objects ou componentes.

---

## 5. Executar somente o novo cenário

```powershell
npx playwright test --project=chromium -g "UI-LIST-14" --headed
```

Depois, execute o arquivo completo:

```powershell
npx playwright test tests/ui/heroes-list.spec.ts --project=chromium
```

Por último, execute toda a suíte:

```powershell
npm run test:ui
```

---

# 📚 Como incluir o cenário no catálogo e na matriz

A matriz é gerada a partir de duas fontes:

```text
docs/catalogo-cenarios.json
reports/playwright-results.json
```

O catálogo contém informações de planejamento:

- cenário;
- camada;
- funcionalidade;
- prioridade;
- decisão de automação;
- situação;
- categoria;
- arquivo;
- justificativa.

O relatório JSON contém o resultado técnico da execução:

- status;
- duração;
- navegador;
- erros;
- tentativas.

---

## 1. Cadastrar o novo cenário

Abra:

```text
docs/catalogo-cenarios.json
```

Inclua uma nova entrada:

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

É necessário manter o JSON válido, observando:

- vírgulas entre os registros;
- aspas duplas;
- ausência de vírgula depois do último item;
- ausência de comentários.

---

## 2. Validar o catálogo

```powershell
node -e "JSON.parse(require('fs').readFileSync('docs/catalogo-cenarios.json','utf8')); console.log('Catálogo JSON válido')"
```

Resultado esperado:

```text
Catálogo JSON válido
```

---

## 3. Executar os testes

```powershell
npm run test:ui
```

O Playwright atualizará:

```text
reports/playwright-results.json
```

---

## 4. Atualizar a matriz automaticamente

```powershell
npm run matrix
```

O arquivo atualizado será:

```text
docs/matriz-de-cenarios.md
```

A matriz consolida:

- dados de planejamento do catálogo;
- status da última execução;
- duração;
- navegador;
- cenário implementado ou pendente.

O arquivo `matriz-de-cenarios.md` não deve ser editado manualmente. Alterações de planejamento devem ser feitas no catálogo.

---

## Situação dos Cenários

Os cenários apresentados nos relatórios utilizam a seguinte classificação:

| Situação | Significado |
|----------|-------------|
| Implementado | Cenário automatizado e executado contra a aplicação |
| Implementado em mock | Cenário automatizado utilizando respostas simuladas devido à indisponibilidade da API real |
| Bloqueado por dependência externa | Não foi possível executar por indisponibilidade do serviço externo (API Key) |
| Implementado parcialmente | O cenário foi automatizado, porém possui limitações conhecidas (ex.: performance em ambiente mock) |
| Não aplicável | Cenário não se aplica à versão atual da aplicação |

# 📊 Como gerar os relatórios de qualidade

## Relatório HTML oficial do Playwright

É gerado automaticamente durante a execução:

```text
playwright-report/index.html
```

Para abrir:

```powershell
npm run report
```

Ou:

```powershell
npx playwright show-report
```

Esse relatório apresenta:

- testes aprovados e reprovados;
- duração;
- passos executados;
- erros;
- anexos;
- screenshots;
- vídeos;
- traces.

---

## Relatório JSON

É gerado em:

```text
reports/playwright-results.json
```

Esse arquivo alimenta:

- matriz automática;
- dashboard executivo;
- futuras integrações;
- indicadores de qualidade.

Não deve ser alterado manualmente.

---

## Matriz automática

Para atualizar:

```powershell
npm run matrix
```

Saída:

```text
docs/matriz-de-cenarios.md
```

---

## Dashboard executivo

Para gerar:

```powershell
npm run dashboard
```

Saída:

```text
reports/quality-dashboard.html
```

Para abrir no Windows:

```powershell
start reports\quality-dashboard.html
```

O dashboard apresenta:

- quantidade de cenários catalogados;
- aprovados;
- reprovados;
- instáveis;
- taxa de sucesso;
- duração total e média;
- cenário mais lento;
- distribuição por camada;
- distribuição por prioridade;
- distribuição por categoria;
- resultado detalhado.

---

## Gerar matriz e dashboard juntos

```powershell
npm run docs:quality
```

Esse comando deve executar:

```text
npm run matrix
        ↓
npm run dashboard
```

---

## Executar o fluxo completo de qualidade

```powershell
npm run quality
```

O fluxo completo deve:

1. executar os testes de UI no Chromium;
2. gerar o relatório HTML;
3. gerar o relatório JSON;
4. atualizar a matriz;
5. gerar o dashboard;
6. manter o código de erro caso existam testes reprovados.

Essa última característica é importante para integração futura com CI/CD.

---

# 📁 Localização dos artefatos

| Artefato | Localização |
|---|---|
| Relatório HTML Playwright | `playwright-report/index.html` |
| Relatório JSON | `reports/playwright-results.json` |
| Dashboard executivo | `reports/quality-dashboard.html` |
| Matriz automática | `docs/matriz-de-cenarios.md` |
| Catálogo de cenários | `docs/catalogo-cenarios.json` |
| Plano de testes | `docs/plano-de-testes.md` |
| Evidências de falha | `test-results/` |
| Screenshots | `test-results/<teste>/` |
| Vídeos | `test-results/<teste>/video.webm` |
| Traces | `test-results/<teste>/trace.zip` |
| Auditoria Axe | anexos do relatório Playwright |

---

# 📸 Evidências de falha

O projeto está configurado para gerar:

```typescript
use: {
  trace: 'retain-on-failure',
  screenshot: 'only-on-failure',
  video: 'retain-on-failure',
}
```

Quando um teste falhar, as evidências serão armazenadas em:

```text
test-results/
```

Para abrir um trace:

```powershell
npx playwright show-trace caminho\para\trace.zip
```

---

# ♿ Relatório de acessibilidade

O cenário `UI-07` utiliza Axe Core.

As violações encontradas não significam falha da automação. Elas representam não conformidades reais do portal analisado.

Os resultados são anexados ao relatório do Playwright em formato JSON.

Foram identificados achados como:

- ausência do atributo `lang`;
- imagens sem texto alternativo;
- links sem nome acessível;
- controles sem `aria-label`.

O teste deve confirmar que a auditoria foi executada e gerar evidências, sem ocultar os achados encontrados.

---

# 🔄 Fluxo recomendado para novas alterações

Sempre que um novo cenário for implementado:

```text
1. Analisar o risco
2. Escolher a camada adequada
3. Definir o ID
4. Implementar o teste
5. Atualizar Page Object ou componente
6. Executar apenas o novo cenário
7. Executar o arquivo completo
8. Executar a suíte de regressão
9. Atualizar catalogo-cenarios.json
10. Gerar a matriz
11. Gerar o dashboard
12. Revisar os relatórios
13. Realizar o commit
```

Comandos:

```powershell
npx playwright test --project=chromium -g "ID-DO-CENARIO"
npm run test:ui
npm run matrix
npm run dashboard
git status
git add .
git commit -m "test(ui): adiciona cenário ..."
```

---

# ⚙️ Scripts disponíveis

A seção `scripts` do `package.json` deve possuir uma estrutura semelhante:

```json
"scripts": {
  "test": "playwright test",
  "test:ui": "playwright test tests/ui --project=chromium",
  "test:api:mock": "playwright test tests/api/mock-heroes.spec.ts tests/api/mock-search.spec.ts tests/api/mock-details.spec.ts --project=chromium",
  "test:all": "playwright test tests/ui tests/api --project=chromium",
  "test:headed": "playwright test tests/ui --project=chromium --headed",
  "test:debug": "playwright test --debug",
  "matrix": "node scripts/gerar-matriz.cjs",
  "dashboard": "node scripts/gerar-dashboard.cjs",
  "docs:quality": "npm run matrix && npm run dashboard",
  "quality": "node scripts/executar-qualidade.cjs",
  "report": "playwright show-report"
}
```

Não devem existir dois blocos `"scripts"` no `package.json`.

---

# ✅ Checklist antes do commit

Execute:

```powershell
npx tsc --noEmit
npm run test:ui
npm run matrix
npm run dashboard
```

Depois confira:

```powershell
git status
```

Verifique também:

- ausência de `test.only`;
- ausência de `page.pause()`;
- ausência de chaves ou credenciais;
- documentação atualizada;
- matriz gerada;
- dashboard atualizado;
- nenhum arquivo temporário indevido preparado para commit.