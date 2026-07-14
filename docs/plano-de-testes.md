# Plano de Testes — Marvel Rivals Hub

## 1. Objetivo

Este plano define a estratégia de qualidade utilizada para validar o Marvel Rivals Hub, considerando:

- o portal público Marvel Rivals Heroes;
- a Marvel Rivals API;
- cenários funcionais e não funcionais;
- automação baseada em risco;
- sustentabilidade e manutenção da suíte;
- geração de evidências e rastreabilidade.

O objetivo não é automatizar todos os cenários possíveis, mas priorizar os fluxos com maior risco e valor para o produto.

---

## 2. Escopo

### 2.1 Frontend

Portal público:

`https://www.marvelrivals.com/heroes/index.html`

Funcionalidades avaliadas:

- carregamento inicial;
- exibição do detalhe do herói;
- abertura da lista de heróis;
- seleção de personagens;
- navegação entre heróis;
- renderização das imagens;
- apresentação das habilidades;
- apresentação da história — Lore;
- responsividade;
- acessibilidade;
- tratamento de falhas;
- comportamento em múltiplos cliques;
- erros de execução no navegador.

### 2.2 API

Marvel Rivals API.

Funcionalidades previstas:

- listagem de heróis;
- busca por nome;
- consulta de detalhes;
- validação do contrato;
- autenticação;
- respostas de erro;
- tempo de resposta;
- indisponibilidade;
- timeout.

### Camada de API Real

A suíte real foi preparada para utilizar autenticação por `x-api-key`, mas permanece condicionada à obtenção de uma chave válida.

Essa camada deverá validar:

- status HTTP reais;
- autenticação;
- contrato retornado pelo servidor;
- mensagens de erro reais;
- indisponibilidade;
- timeout;
- tempo de resposta do fornecedor.

### Camada de API Mock

Foi utilizada para manter a execução independente de uma dependência externa indisponível.

Essa camada cobre:

- respostas positivas;
- respostas negativas;
- coleções vazias;
- campos nulos;
- busca parcial;
- busca inexistente;
- validação de estrutura;
- simulação de tempo de resposta.

A camada mock não substitui a validação da API real.

### 2.3 Fora do escopo

- desenvolvimento de um frontend próprio;
- testes de infraestrutura interna da Marvel ou NetEase;
- correção dos defeitos encontrados no portal externo;
- testes completos de carga e estresse;
- validação visual pixel a pixel;
- testes de segurança ofensiva;
- comparação por OCR dos nomes incorporados às imagens da listagem.

---

## Bloqueio identificado na camada de API

Durante a preparação dos testes da Marvel Rivals API, foi identificado um bloqueio externo relacionado à autenticação.

A documentação informa que as requisições autenticadas devem utilizar o header:


x-api-key: <API_KEY>

## 3. Discovery técnico realizado

Durante a análise exploratória da aplicação, foram identificadas as seguintes características:

- o portal abre diretamente o detalhe de um herói;
- a lista de personagens é aberta pelo botão “More Heroes”;
- os itens da listagem possuem atributos `data-id` e `data-index`;
- o nome visível na listagem está incorporado à imagem do card;
- o nome textual do personagem é validado na página de detalhes;
- o portal utiliza animações contínuas em alguns controles;
- alguns botões são links vazios estilizados por CSS;
- os dados do frontend não aparentam utilizar diretamente a API pública do desafio;
- existem recursos externos hospedados em outros domínios;
- o conteúdo possui comportamento dinâmico e navegação por parâmetros na URL.

A estratégia de automação foi adaptada ao comportamento real da aplicação.

---

## 4. Riscos identificados

| ID | Risco | Impacto | Probabilidade | Tratamento |
|---|---|---:|---:|---|
| RSK-01 | Página ou recurso externo indisponível | Alto | Média | Interceptação de recurso, evidências e registro da limitação |
| RSK-02 | API pública ou dashboard indisponível | Alto | Alta | Estrutura preparada, execução condicionada à disponibilidade |
| RSK-03 | Classes CSS ou DOM alterados | Alto | Média | Page Objects, componentes e seletores semânticos |
| RSK-04 | Animações impedirem interação automática | Médio | Alta | Uso controlado de `dispatchEvent` em elementos continuamente animados |
| RSK-05 | Imagens não carregarem ou carregarem fora da área visível | Alto | Média | Validação de `src`, `complete`, `naturalWidth` e rolagem |
| RSK-06 | IDs duplicados na lista | Alto | Baixa | Validação de unicidade dos `data-id` |
| RSK-07 | Itens finais inacessíveis por rolagem | Médio | Média | Teste do último item e de elementos fora da área inicial |
| RSK-08 | Erros JavaScript silenciosos | Alto | Média | Monitoramento de `console.error` e `pageerror` |
| RSK-09 | Interface não responsiva | Médio | Média | Execução em desktop, tablet e mobile |
| RSK-10 | Barreiras de acessibilidade | Alto | Alta | Auditoria Axe Core e relatório das não conformidades |
| RSK-11 | Múltiplos cliques gerarem duplicidade | Médio | Média | Cenário transversal de múltiplos cliques |
| RSK-12 | Automação excessivamente dependente de dados fixos | Médio | Média | Seleção por índice e identificadores dinâmicos |
| RSK-13 | Testes instáveis por rede ou CDN | Médio | Média | Esperas condicionais e evidências de falha |
| RSK-14 | Divergência entre desafio e portal atual | Médio | Alta | Registro das adaptações na documentação |
| RSK-15 | Dashboard de geração da API Key indisponível | Alto | Alta | Documentação do bloqueio e implementação de mocks |
| RSK-16 | Mock divergir do contrato real da API | Alto | Média | Manter contratos versionados e executar testes reais assim que a chave estiver disponível |
| RSK-17 | Resultado de performance do mock ser interpretado como performance real | Médio | Média | Identificar explicitamente o cenário HERO-05 como medição controlada |

---

## 5. Estratégia de testes

A estratégia segue uma abordagem em camadas.

### 5.1 Camada de API

Concentra a maior cobertura das regras e contratos, por ser:

- mais rápida;
- menos frágil;
- mais simples de diagnosticar;
- adequada para cenários positivos e negativos;
- apropriada para validação de contrato e tempo de resposta.

Exemplos:

- listar heróis;
- buscar por nome;
- buscar item inexistente;
- consultar detalhes;
- validar status HTTP;
- validar estrutura JSON;
- validar autenticação;
- validar timeout e indisponibilidade.

### 5.2 Camada de integração

Valida a consistência entre dados, identificadores e fluxos.

Exemplos:

- identificar o herói selecionado;
- validar que o identificador da listagem corresponde ao detalhe;
- validar alteração da URL;
- verificar integridade dos IDs.

A integração direta API × frontend não será assumida sem evidência, pois durante o discovery foi observado que o portal não aparenta consumir diretamente a API pública do desafio.

### 5.3 Camada de UI

Mantém uma quantidade menor de testes, concentrada nos fluxos de maior valor:

- carregamento;
- abertura da lista;
- seleção de herói;
- detalhe;
- imagens;
- habilidades;
- Lore;
- navegação;
- responsividade.

### 5.4 Testes não funcionais

Incluem:

- acessibilidade;
- responsividade;
- erros de console;
- resiliência;
- timeout;
- indisponibilidade;
- múltiplos cliques;
- tempo de resposta da API.

---

## 6. Critérios de priorização

A prioridade foi definida considerando:

1. impacto da falha para o usuário;
2. frequência de uso;
3. criticidade do fluxo;
4. probabilidade de regressão;
5. facilidade de detecção manual;
6. custo e estabilidade da automação;
7. dependências externas;
8. aderência aos objetivos do desafio.

### Prioridade Alta

- fluxo principal;
- carregamento;
- listagem;
- navegação para detalhe;
- imagens;
- informações do herói;
- IDs únicos;
- erros de console;
- contrato da API;
- autenticação;
- indisponibilidade.

### Prioridade Média

- responsividade;
- acessibilidade;
- Lore;
- navegação anterior e próxima;
- reabertura da lista;
- rolagem;
- múltiplos cliques;
- timeout.

### Prioridade Baixa

- funcionalidades não identificadas no portal;
- validações visuais cosméticas;
- cenários com baixo retorno e alta fragilidade.

---

## 7. Distribuição por camada

| Camada | Objetivo | Proporção esperada |
|---|---|---:|
| API | Contrato, regras, erros e desempenho | Maior cobertura |
| Integração | Consistência de IDs e transições | Cobertura intermediária |
| UI | Fluxos críticos e experiência do usuário | Cobertura seletiva |
| Não funcional | Acessibilidade, responsividade e resiliência | Cenários direcionados |

A estratégia evita concentrar toda a cobertura na interface.

---

### Classificação dos resultados

Os cenários automatizados podem assumir os seguintes estados:

| Situação | Descrição |
|----------|-----------|
| Implementado | Executado com sucesso utilizando a aplicação alvo |
| Implementado em mock | Executado utilizando respostas simuladas baseadas no contrato oficial |
| Bloqueado por dependência externa | Não executado devido à indisponibilidade da geração da API Key oficial |
| Implementado parcialmente | Automatizado, porém dependente de validação complementar em ambiente real |

## 8. Abordagem de automação

A automação foi implementada com:

- Playwright;
- TypeScript;
- Page Object Model;
- componentes reutilizáveis;
- Axe Core;
- execução por navegador;
- screenshots em falhas;
- vídeos em falhas;
- traces em falhas;
- relatório HTML;
- relatório JSON;
- matriz gerada automaticamente;
- GitHub Actions.

### Princípios utilizados

- não automatizar apenas para aumentar quantidade;
- preferir seletores semânticos;
- evitar esperas fixas;
- utilizar esperas condicionais;
- centralizar interações em Page Objects;
- separar listagem, detalhes e componentes;
- executar cenários de forma independente;
- gerar evidências automaticamente;
- manter os dados de planejamento fora do código dos testes.

---

## 9. Critérios de entrada

- ambiente configurado;
- Node.js, npm e Playwright instalados;
- navegadores Playwright instalados;
- portal disponível;
- configuração válida;
- dependências instaladas;
- API Key disponível para testes autenticados.

---

## 10. Critérios de saída

A execução é considerada concluída quando:

- os cenários de alta prioridade foram executados;
- falhas possuem evidências;
- não conformidades foram registradas;
- a matriz foi atualizada;
- limitações foram documentadas;
- o relatório HTML foi gerado;
- os resultados relevantes foram revisados.

Não é obrigatório que todos os testes estejam aprovados. Falhas reais do produto devem permanecer registradas.

---

## 11. Evidências

As evidências incluem:

- relatório HTML do Playwright;
- relatório JSON;
- screenshots;
- vídeos;
- traces;
- anexos do Axe Core;
- logs de console;
- matriz de cenários;
- histórico de commits.

---

## 12. Limitações conhecidas

- a aplicação testada é externa;
- não existe acesso ao código-fonte;
- alguns elementos possuem animações contínuas;
- alguns controles não possuem nome acessível;
- o nome dos heróis na listagem está incorporado às imagens;
- a API e o frontend podem utilizar fontes de dados independentes;
- indisponibilidades de rede podem influenciar a execução;
- testes Axe não substituem avaliação manual completa;
- a API pública pode ficar temporariamente indisponível.

---

## 13. Uso de IA

A IA foi utilizada como apoio para:

- estruturação inicial do framework;
- sugestão de cenários;
- revisão de código;
- elaboração da documentação;
- análise dos erros de execução;
- organização da estratégia.

Todos os seletores, comportamentos e resultados foram validados manualmente no portal, no DevTools e por meio das execuções do Playwright.

As decisões finais de priorização, arquitetura, adaptação dos cenários e aceitação dos resultados permaneceram sob responsabilidade da profissional responsável pelo case.