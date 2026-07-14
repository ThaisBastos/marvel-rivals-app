# Plano de Testes — Marvel Rivals Hub

## 1. Objetivo

Este plano estabelece a estratégia de qualidade adotada para validar o **Marvel Rivals Hub**, contemplando o portal público Marvel Rivals Heroes, a camada de API, os cenários funcionais e não funcionais, os riscos relevantes e a abordagem de automação.

O objetivo não é automatizar indiscriminadamente todos os cenários possíveis. A proposta é concentrar os esforços nos fluxos de maior valor, risco e impacto para o usuário, mantendo a suíte sustentável, rastreável e tecnicamente justificável.

Este documento cobre os cinco pontos centrais solicitados no desafio:

- riscos identificados;
- estratégia de testes;
- critérios de priorização;
- distribuição por camada;
- abordagem de automação.

---

## 2. Escopo

### 2.1 Frontend

Portal público:

```text
https://www.marvelrivals.com/heroes/index.html
```

Funcionalidades avaliadas:

- carregamento inicial da página;
- exibição do detalhe do herói;
- abertura da lista de heróis;
- seleção de personagens;
- navegação entre heróis;
- renderização de imagens;
- exibição de habilidades;
- exibição de Lore;
- responsividade;
- acessibilidade;
- tratamento de falhas;
- comportamento em múltiplos cliques;
- erros de console e exceções de página.

### 2.2 API

Funcionalidades previstas:

- listagem de heróis;
- busca por nome;
- busca parcial;
- consulta de detalhes;
- validação de contrato;
- autenticação;
- respostas negativas;
- coleção vazia;
- campos nulos;
- tempo de resposta;
- indisponibilidade;
- timeout.

### 2.3 Camada de API real

A API real exige autenticação por meio do cabeçalho:

```http
x-api-key: <API_KEY>
```

A suíte foi preparada para consumir a API real, porém sua execução ficou condicionada à obtenção de uma chave válida.

Essa camada deverá validar, quando disponível:

- status HTTP reais;
- autenticação;
- contrato retornado pelo servidor;
- mensagens de erro reais;
- comportamento em timeout;
- indisponibilidade;
- latência real do fornecedor;
- integração com a infraestrutura externa.

### 2.4 Camada de API Mock

Como o dashboard oficial de geração da API Key permaneceu indisponível, foi adotada uma estratégia de mock para manter a cobertura dos cenários previstos no desafio.

A camada mock cobre:

- respostas positivas;
- respostas negativas;
- coleção vazia;
- busca exata;
- busca parcial;
- busca inexistente;
- campo vazio;
- caracteres especiais;
- detalhe do herói;
- campos nulos;
- validação de estrutura;
- simulação controlada de tempo de resposta.

A camada mock **não substitui** a validação da API real. Ela reduz a dependência de um serviço externo indisponível e mantém a suíte executável.

### 2.5 Fora do escopo

- desenvolvimento de um frontend próprio;
- correção dos defeitos encontrados no portal externo;
- testes de infraestrutura interna da Marvel ou NetEase;
- testes completos de carga e estresse;
- testes de segurança ofensiva;
- validação visual pixel a pixel;
- comparação por OCR dos nomes incorporados às imagens;
- certificação completa de acessibilidade;
- validação de performance real da API enquanto a chave permanecer indisponível.

---

## 3. Contexto e discovery técnico

Durante a análise exploratória, foram identificadas as seguintes características:

- o portal abre diretamente no detalhe de um herói;
- a lista é acessada pelo botão **More Heroes**;
- os itens possuem atributos `data-id` e `data-index`;
- parte do conteúdo textual da listagem está incorporada às imagens;
- o portal utiliza animações contínuas em alguns controles;
- alguns botões são links vazios estilizados por CSS;
- alguns elementos não possuem nome acessível;
- existem recursos hospedados em domínios externos;
- o comportamento é dinâmico e depende de parâmetros de URL;
- o frontend não aparenta consumir diretamente a API pública utilizada no desafio;
- a geração da API Key oficial estava indisponível.

Essas descobertas influenciaram diretamente a estratégia, os riscos, os seletores e a distribuição dos testes por camada.

---

## 4. Riscos identificados

A análise de riscos considerou impacto, probabilidade e capacidade de detecção.

| ID | Risco | Impacto | Probabilidade | Prioridade de tratamento | Mitigação |
|---|---|---:|---:|---:|---|
| RSK-01 | Página ou recurso externo indisponível | Alto | Média | Alta | Evidências automáticas, interceptação controlada e documentação da limitação |
| RSK-02 | Dashboard de geração da API Key indisponível | Alto | Alta | Crítica | Implementação de API Mock e registro do bloqueio |
| RSK-03 | Mock divergir do contrato real | Alto | Média | Alta | Contratos versionados e validação contra a API real quando a chave estiver disponível |
| RSK-04 | Alterações no DOM ou em classes CSS | Alto | Média | Alta | Page Objects, componentes e centralização de locators |
| RSK-05 | Animações contínuas impedirem cliques | Médio | Alta | Alta | Uso controlado de `dispatchEvent` apenas quando tecnicamente necessário |
| RSK-06 | Imagens não carregarem | Alto | Média | Alta | Validação de `src`, `complete`, `naturalWidth`, `naturalHeight` e rolagem |
| RSK-07 | IDs duplicados na listagem | Alto | Baixa | Média | Validação de unicidade de `data-id` |
| RSK-08 | Itens finais inacessíveis por rolagem | Médio | Média | Média | Cenários do último item e elementos fora da área inicial |
| RSK-09 | Erros JavaScript silenciosos | Alto | Média | Alta | Monitoramento de `console.error`, `pageerror` e logs estruturados |
| RSK-10 | Interface quebrar em resoluções menores | Médio | Média | Média | Validação em desktop, tablet e mobile |
| RSK-11 | Barreiras de acessibilidade | Alto | Alta | Alta | Auditoria Axe Core e registro dos achados |
| RSK-12 | Múltiplos cliques duplicarem estado ou modal | Médio | Média | Média | Cenário transversal específico |
| RSK-13 | Flakiness causada por CDN, rede ou terceiros | Médio | Média | Alta | Esperas condicionais, isolamento e evidências de falha |
| RSK-14 | Dependência excessiva de dados fixos | Médio | Média | Média | Seleção por índice e identificadores dinâmicos |
| RSK-15 | Cenários do desafio não existirem no portal atual | Médio | Alta | Média | Classificação como não aplicável ou candidato futuro |
| RSK-16 | Performance mock ser confundida com performance real | Médio | Média | Média | Identificação explícita do cenário como medição controlada |
| RSK-17 | Falta de rastreabilidade entre execução e documentação | Alto | Média | Alta | Catálogo, matriz automática, dashboard e relatórios JSON/HTML |
| RSK-18 | Falha sem evidência suficiente para diagnóstico | Alto | Média | Alta | Screenshot, vídeo, trace, logs e anexos por cenário |

### 4.1 Riscos críticos

Os riscos mais relevantes são:

1. indisponibilidade da API Key;
2. divergência entre mock e API real;
3. alterações no DOM;
4. erros silenciosos;
5. indisponibilidade de recursos externos;
6. falhas sem evidência adequada.

### 4.2 Estratégia de resposta ao risco

As respostas adotadas foram:

- **evitar**: não concentrar toda a cobertura na UI;
- **mitigar**: utilizar Page Objects, mocks, logs e esperas condicionais;
- **aceitar conscientemente**: limitações externas documentadas;
- **monitorar**: registrar console, page errors, requests e respostas HTTP;
- **transferir para camada adequada**: validar contrato e erros preferencialmente em API.

---

## 5. Estratégia de testes

A estratégia foi baseada em risco, valor e sustentabilidade.

### 5.1 Princípios

- testar mais nas camadas rápidas e estáveis;
- manter na UI apenas os fluxos críticos;
- separar planejamento de execução;
- evitar duplicidade de cobertura;
- automatizar cenários com alto retorno;
- não mascarar defeitos reais do produto;
- gerar evidências suficientes para diagnóstico;
- manter os testes independentes;
- priorizar legibilidade e manutenção;
- documentar limitações e decisões.

### 5.2 Estratégia por camada

#### API Mock

Responsável por:

- contratos;
- respostas positivas;
- respostas negativas;
- coleções vazias;
- campos nulos;
- busca exata e parcial;
- validação de entrada;
- tempo controlado.

#### API Real

Quando a chave estiver disponível, deverá complementar:

- autenticação real;
- status HTTP reais;
- timeout real;
- indisponibilidade real;
- latência real;
- contrato publicado pelo servidor.

#### Integração

Responsável por:

- consistência de IDs;
- coerência entre listagem e detalhe;
- alteração de URL;
- navegação entre estados;
- integridade estrutural dos itens.

#### UI

Responsável por:

- carregamento da página;
- exibição da lista;
- navegação para detalhes;
- renderização de imagens;
- habilidades;
- Lore;
- navegação anterior e próxima;
- reabertura da lista;
- comportamento em múltiplos cliques.

#### Não funcional

Responsável por:

- acessibilidade;
- responsividade;
- erros de console;
- resiliência;
- observabilidade;
- evidências;
- estabilidade da suíte.

### 5.3 Tipos de teste

| Tipo | Objetivo |
|---|---|
| Smoke | Confirmar que o fluxo principal está disponível |
| Funcional | Validar comportamento esperado |
| Negativo | Validar entradas inválidas e ausência de resultados |
| Contrato | Validar estrutura e tipos retornados |
| Integração | Validar consistência entre dados e navegação |
| Responsividade | Validar disponibilidade dos elementos em diferentes viewports |
| Acessibilidade | Identificar violações automáticas WCAG |
| Resiliência | Validar indisponibilidade, falha de recurso e múltiplos cliques |
| Observabilidade | Detectar erros de console e exceções |
| Performance controlada | Validar limite técnico em mock |
| Regressão | Garantir que fluxos existentes continuem funcionando |

---

## 6. Critérios de priorização

A prioridade foi definida por meio dos seguintes critérios:

1. impacto da falha para o usuário;
2. criticidade do fluxo;
3. frequência de uso;
4. probabilidade de regressão;
5. exposição a dependências externas;
6. facilidade de detecção manual;
7. custo de manutenção;
8. estabilidade da automação;
9. valor para o desafio;
10. capacidade de execução na camada adequada.

### 6.1 Matriz de decisão

| Critério | Peso sugerido |
|---|---:|
| Impacto para o usuário | 25% |
| Criticidade do fluxo | 20% |
| Frequência de uso | 15% |
| Probabilidade de regressão | 15% |
| Dependência externa | 10% |
| Custo de manutenção | 10% |
| Aderência ao desafio | 5% |

### 6.2 Classificação de prioridade

#### Alta

Aplicada quando a falha:

- bloqueia o fluxo principal;
- impede o carregamento;
- afeta listagem, detalhe ou imagens;
- causa inconsistência de dados;
- gera erro silencioso;
- compromete contrato;
- compromete acessibilidade crítica;
- envolve indisponibilidade ou autenticação.

#### Média

Aplicada quando a falha:

- afeta experiência, mas não bloqueia o fluxo principal;
- aparece em navegação alternativa;
- envolve responsividade;
- envolve Lore;
- envolve reabertura da lista;
- envolve rolagem;
- envolve múltiplos cliques;
- envolve timeout controlado.

#### Baixa

Aplicada quando:

- a funcionalidade não foi identificada;
- o impacto é cosmético;
- o cenário possui alta fragilidade e baixo retorno;
- a validação depende de comportamento não estável;
- o cenário não agrega valor proporcional ao custo.

### 6.3 Critério de automação

Um cenário é automatizado quando:

- possui repetibilidade;
- possui retorno relevante;
- pode ser isolado;
- possui resultado objetivo;
- está na camada adequada;
- não depende exclusivamente de avaliação visual humana;
- contribui para regressão ou prevenção de defeitos.

Um cenário pode não ser automatizado quando:

- não existe na versão atual;
- é altamente subjetivo;
- exige validação manual especializada;
- depende de serviço indisponível;
- possui custo maior que o benefício;
- não possui comportamento determinístico.

---

## 7. Distribuição por camada

A distribuição segue o princípio de maior cobertura nas camadas mais rápidas e estáveis.

| Camada | Objetivo | Característica | Cobertura |
|---|---|---|---|
| API Mock | Contratos e regras controladas | Rápida e determinística | Maior |
| API Real | Integração com fornecedor | Dependente de chave e disponibilidade | Complementar |
| Integração | Consistência entre IDs e navegação | Intermediária | Seletiva |
| UI | Fluxos críticos do usuário | Mais lenta e sensível ao DOM | Enxuta |
| Não funcional | Acessibilidade, responsividade e resiliência | Direcionada | Específica |

### 7.1 Distribuição prática

- API Mock: `HERO-01` a `HERO-05`, `BUS-01` a `BUS-05`, `DET-01` a `DET-05`;
- UI: carregamento, listagem, detalhe, imagens, navegação e componentes;
- Integração: IDs, URL, seleção e transição;
- Não funcional: acessibilidade, responsividade, console e resiliência.

### 7.2 Justificativa da distribuição

A estratégia evita uma suíte excessivamente concentrada na interface. A UI foi reservada aos fluxos em que a experiência visual e a interação são indispensáveis. Contratos, respostas negativas e variações de dados foram mantidos na camada de API Mock por serem mais rápidos, estáveis e diagnósticos.

---

## 8. Abordagem de automação

### 8.1 Tecnologias

- Playwright;
- TypeScript;
- Node.js;
- Axe Core;
- Git;
- HTML Reporter;
- JSON Reporter.

### 8.2 Arquitetura

A suíte utiliza:

- Page Object Model;
- componentes reutilizáveis;
- fixtures;
- mocks;
- catálogo centralizado de cenários;
- logger estruturado;
- scripts de geração de matriz;
- dashboard executivo;
- relatórios automáticos.

### 8.3 Práticas adotadas

- locators centralizados;
- separação entre teste e implementação;
- esperas condicionais;
- ausência de sleeps fixos como estratégia principal;
- isolamento por cenário;
- execução paralela controlada;
- dados mockados versionados;
- cenários com IDs rastreáveis;
- logs por teste;
- evidências automáticas;
- classificação de status;
- manutenção do catálogo como fonte de planejamento.

### 8.4 Logs e observabilidade

Cada cenário pode gerar:

- log estruturado;
- início e fim;
- etapas;
- warnings;
- erros;
- timeout;
- falha de assertion;
- request failed;
- erro de console;
- page error;
- duração;
- status final.

### 8.5 Evidências

Em falhas, são mantidos:

- screenshot;
- vídeo;
- trace;
- stack trace;
- execution log;
- anexos;
- JSON do Axe;
- erros de console.

### 8.6 Relatórios

| Relatório | Finalidade |
|---|---|
| HTML Playwright | Análise detalhada da execução |
| JSON Playwright | Fonte técnica para consolidação |
| Matriz automática | Rastreabilidade entre planejamento e resultado |
| Dashboard executivo | Visão gerencial |
| Logs por cenário | Diagnóstico |
| Relatórios Axe | Evidência de acessibilidade |

### 8.7 Sustentabilidade

A suíte foi estruturada para:

- facilitar novos cenários;
- reduzir duplicação;
- limitar impacto de mudanças;
- permitir execução por arquivo ou cenário;
- permitir evolução para CI/CD;
- separar API real e mock;
- manter rastreabilidade automática.

---

## 9. Critérios de entrada

A execução pode iniciar quando:

- Node.js e npm estão instalados;
- dependências foram instaladas;
- Playwright e navegadores estão disponíveis;
- configuração TypeScript está válida;
- portal está acessível;
- fixtures e mocks estão versionados;
- catálogo está válido;
- API Key está disponível para testes reais, quando aplicável.

---

## 10. Critérios de saída

A execução é considerada concluída quando:

- cenários de alta prioridade foram executados;
- falhas possuem evidências;
- achados foram registrados;
- matriz foi atualizada;
- dashboard foi atualizado;
- limitações foram documentadas;
- relatório HTML foi gerado;
- logs foram revisados;
- resultados foram analisados.

Não é obrigatório que todos os cenários estejam aprovados. Falhas reais e não conformidades devem permanecer visíveis.

---

## 11. Classificação dos resultados

| Situação | Descrição |
|---|---|
| Implementado | Executado contra a aplicação alvo |
| Implementado em mock | Executado com respostas simuladas |
| Implementado parcialmente | Exige complemento em ambiente real |
| Bloqueado por dependência externa | Não executado por indisponibilidade de serviço externo |
| Não aplicável | Funcionalidade não existe na versão avaliada |
| Candidato futuro | Previsto para evolução |
| Aprovado | Execução concluída com sucesso |
| Reprovado | Falha de validação ou comportamento |
| Instável | Comportamento intermitente |
| Executado com achados | Auditoria concluída com não conformidades encontradas |

---

## 12. Limitações conhecidas

- aplicação externa sem acesso ao código-fonte;
- dependência de CDN e recursos de terceiros;
- animações contínuas;
- controles sem nome acessível;
- nomes incorporados às imagens;
- API real sem chave;
- performance real não validada;
- mobile validado por viewport;
- acessibilidade automática não substitui avaliação manual;
- mock pode divergir do contrato real;
- mudanças externas podem impactar os testes.

---

## 13. Melhorias futuras

- execução contra API real;
- GitHub Actions;
- publicação automática de relatórios;
- testes visuais;
- performance real;
- Docker;
- execução cross-browser contínua;
- quality gates;
- histórico de tendências;
- integração com Jira;
- contrato automatizado por schema;
- monitoramento de flakiness.

---

## 14. Uso de Inteligência Artificial

A IA foi utilizada como ferramenta de apoio para:

- brainstorming de cenários;
- revisão de código;
- análise de erros;
- organização da estratégia;
- melhoria da documentação;
- criação inicial de artefatos;
- revisão de boas práticas.

Todas as decisões, seletores, fluxos e resultados foram validados manualmente no portal, no DevTools e nas execuções do Playwright.

A responsabilidade final pela estratégia, priorização, arquitetura, implementação e aceite permaneceu com a autora do case.

---

## 15. Conclusão

A estratégia adotada combina cobertura, velocidade, estabilidade e rastreabilidade.

A automação foi distribuída de forma consciente entre API Mock, integração, UI e testes não funcionais. Os riscos foram tratados de acordo com impacto e probabilidade, e as limitações externas foram registradas de forma transparente.

O resultado é uma suíte sustentável, orientada a risco e preparada para evolução futura.