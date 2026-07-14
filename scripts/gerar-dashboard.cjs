const fs = require('node:fs');
const path = require('node:path');

const raiz = path.resolve(__dirname, '..');

const caminhoRelatorio = path.join(
    raiz,
    'reports',
    'playwright-results.json',
);

const caminhoCatalogo = path.join(
    raiz,
    'docs',
    'catalogo-cenarios.json',
);

const caminhoDashboard = path.join(
    raiz,
    'reports',
    'quality-dashboard.html',
);

function lerJson(caminho, descricao) {
    if (!fs.existsSync(caminho)) {
        throw new Error(
            `${descricao} não encontrado em: ${caminho}`,
        );
    }

    return JSON.parse(
        fs.readFileSync(caminho, 'utf8'),
    );
}

function escaparHtml(valor) {
    return String(valor ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');
}

function extrairId(titulo) {
    const correspondencia = titulo.match(
        /\b(?:UI(?:-[A-Z]+)?-\d+|TRV-\d+|HERO-\d+|BUS-\d+|DET-\d+)\b/i,
    );

    return correspondencia
        ? correspondencia[0].toUpperCase()
        : null;
}

function coletarSpecs(suites, acumulador = []) {
    for (const suite of suites ?? []) {
        for (const spec of suite.specs ?? []) {
            acumulador.push(spec);
        }

        coletarSpecs(suite.suites, acumulador);
    }

    return acumulador;
}

function classificarStatus(statuses) {
    if (
        statuses.includes('failed') ||
        statuses.includes('timedOut')
    ) {
        return 'failed';
    }

    if (
        statuses.includes('flaky') ||
        statuses.includes('interrupted')
    ) {
        return 'flaky';
    }

    if (statuses.includes('passed')) {
        return 'passed';
    }

    if (statuses.includes('skipped')) {
        return 'skipped';
    }

    return 'not-run';
}

function consolidarResultados(relatorio) {
    const specs = coletarSpecs(relatorio.suites);
    const execucoes = new Map();

    for (const spec of specs) {
        const id = extrairId(spec.title);

        if (!id) {
            continue;
        }

        const statuses = [];
        const projetos = new Set();
        const erros = [];

        let duracao = 0;

        for (const teste of spec.tests ?? []) {
            if (teste.projectName) {
                projetos.add(teste.projectName);
            }

            for (const resultado of teste.results ?? []) {
                statuses.push(resultado.status);

                duracao += resultado.duration ?? 0;

                for (const erro of resultado.errors ?? []) {
                    erros.push(
                        erro.message ||
                        erro.value ||
                        'Erro sem mensagem',
                    );
                }
            }
        }

        const status = classificarStatus(statuses);

        const existente = execucoes.get(id);

        if (!existente) {
            execucoes.set(id, {
                id,
                titulo: spec.title,
                status,
                duracao,
                projetos: [...projetos],
                erros,
            });

            continue;
        }

        existente.duracao += duracao;
        existente.erros.push(...erros);

        for (const projeto of projetos) {
            if (!existente.projetos.includes(projeto)) {
                existente.projetos.push(projeto);
            }
        }

        const peso = {
            failed: 1,
            flaky: 2,
            passed: 3,
            skipped: 4,
            'not-run': 5,
        };

        if (peso[status] < peso[existente.status]) {
            existente.status = status;
        }
    }

    return execucoes;
}

function normalizarCatalogo(catalogo) {
    if (Array.isArray(catalogo)) {
        return Object.fromEntries(
            catalogo.map((cenario) => [
                cenario.id,
                {
                    cenario:
                        cenario.cenario ||
                        cenario.nome ||
                        cenario.id,
                    camada:
                        cenario.camada ||
                        cenario.tipo ||
                        'Não informada',
                    funcionalidade:
                        cenario.funcionalidade ||
                        'Não informada',
                    prioridade:
                        cenario.prioridade ||
                        'Não informada',
                    automatizar:
                        cenario.automatizar ??
                        (cenario.automatizado ? 'Sim' : 'Não'),
                    situacao:
                        cenario.situacao ||
                        'Não informada',
                    categoria:
                        cenario.categoria ||
                        'Não informada',
                    arquivo:
                        cenario.arquivo ||
                        '',
                    justificativa:
                        cenario.justificativa ||
                        cenario.descricao ||
                        '',
                },
            ]),
        );
    }

    return catalogo;
}

function formatarDuracao(milissegundos) {
    return `${(milissegundos / 1000)
        .toFixed(2)
        .replace('.', ',')} s`;
}

function criarMapaContagem(linhas, campo) {
    return linhas.reduce((mapa, linha) => {
        const chave =
            linha[campo] || 'Não informado';

        mapa[chave] = (mapa[chave] || 0) + 1;

        return mapa;
    }, {});
}

function gerarBarras(dados) {
    const valores = Object.values(dados);
    const maior = Math.max(...valores, 1);

    return Object.entries(dados)
        .sort((a, b) => b[1] - a[1])
        .map(([nome, valor]) => {
            const largura = Math.max(
                (valor / maior) * 100,
                4,
            );

            return `
        <div class="bar-row">
          <div class="bar-header">
            <span>${escaparHtml(nome)}</span>
            <strong>${valor}</strong>
          </div>

          <div class="bar-track">
            <div
              class="bar-value"
              style="width: ${largura}%"
            ></div>
          </div>
        </div>
      `;
        })
        .join('');
}

function textoStatus(status) {
    const mapa = {
        passed: 'Aprovado',
        failed: 'Reprovado',
        flaky: 'Instável',
        skipped: 'Ignorado',
        'not-run': 'Sem resultado',
    };

    return mapa[status] || status;
}

function gerarDashboard() {
    const relatorio = lerJson(
        caminhoRelatorio,
        'Relatório JSON do Playwright',
    );

    const catalogoBruto = lerJson(
        caminhoCatalogo,
        'Catálogo de cenários',
    );

    const catalogo =
        normalizarCatalogo(catalogoBruto);

    const execucoes =
        consolidarResultados(relatorio);

    const ids = new Set([
        ...Object.keys(catalogo),
        ...execucoes.keys(),
    ]);

    const linhas = [...ids]
        .sort((a, b) =>
            a.localeCompare(b, 'pt-BR', {
                numeric: true,
            }),
        )
        .map((id) => {
            const cadastro = catalogo[id] ?? {};
            const execucao = execucoes.get(id);

            let status =
                execucao?.status || 'not-run';

            if (
                cadastro.situacao === 'Não aplicável' &&
                !execucao
            ) {
                status = 'skipped';
            }

            return {
                id,
                cenario:
                    cadastro.cenario ||
                    execucao?.titulo ||
                    'Cenário sem descrição',
                camada:
                    cadastro.camada ||
                    'Não informada',
                funcionalidade:
                    cadastro.funcionalidade ||
                    'Não informada',
                categoria:
                    cadastro.categoria ||
                    'Não informada',
                prioridade:
                    cadastro.prioridade ||
                    'Não informada',
                automatizar:
                    cadastro.automatizar ??
                    'Não informado',
                situacao:
                    cadastro.situacao ||
                    'Não informada',
                status,
                duracao:
                    execucao?.duracao || 0,
                navegadores:
                    execucao?.projetos?.join(', ') ||
                    '-',
                erros:
                    execucao?.erros || [],
            };
        });

    const executados = linhas.filter(
        (linha) =>
            linha.status !== 'not-run' &&
            linha.status !== 'skipped',
    );

    const aprovados = linhas.filter(
        (linha) => linha.status === 'passed',
    ).length;

    const reprovados = linhas.filter(
        (linha) => linha.status === 'failed',
    ).length;

    const instaveis = linhas.filter(
        (linha) => linha.status === 'flaky',
    ).length;

    const naoExecutados = linhas.filter(
        (linha) =>
            linha.status === 'not-run' ||
            linha.status === 'skipped',
    ).length;

    const taxaSucesso =
        executados.length > 0
            ? (aprovados / executados.length) * 100
            : 0;

    const duracaoTotal = executados.reduce(
        (total, linha) =>
            total + linha.duracao,
        0,
    );

    const tempoMedio =
        executados.length > 0
            ? duracaoTotal / executados.length
            : 0;

    const maisLento = [...executados].sort(
        (a, b) => b.duracao - a.duracao,
    )[0];

    const porCamada = criarMapaContagem(
        linhas,
        'camada',
    );

    const porPrioridade = criarMapaContagem(
        linhas,
        'prioridade',
    );

    const porCategoria = criarMapaContagem(
        linhas,
        'categoria',
    );

    const dataGeracao =
        new Intl.DateTimeFormat('pt-BR', {
            dateStyle: 'long',
            timeStyle: 'medium',
        }).format(new Date());

    const linhasTabela = linhas
        .map(
            (linha) => `
        <tr>
          <td>
            <strong>${escaparHtml(linha.id)}</strong>
          </td>

          <td>${escaparHtml(linha.cenario)}</td>

          <td>
            ${escaparHtml(linha.camada)}
          </td>

          <td>
            ${escaparHtml(linha.prioridade)}
          </td>

          <td>
            <span class="status ${linha.status}">
              ${textoStatus(linha.status)}
            </span>
          </td>

          <td>
            ${formatarDuracao(linha.duracao)}
          </td>

          <td>
            ${escaparHtml(linha.navegadores)}
          </td>
        </tr>
      `,
        )
        .join('');

    const html = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">

  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  >

  <title>Marvel Rivals Quality Dashboard</title>

  <style>
    :root {
      --background: #080b14;
      --surface: #111728;
      --surface-alt: #171f34;
      --border: #2a334b;
      --text: #f4f7ff;
      --muted: #9ca9c7;
      --accent: #6d7cff;
      --success: #25c281;
      --danger: #ef5b6c;
      --warning: #f2b84b;
      --neutral: #8290ad;
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      background:
        radial-gradient(
          circle at top right,
          #202b55 0,
          transparent 32%
        ),
        var(--background);
      color: var(--text);
      font-family:
        Inter,
        Segoe UI,
        Arial,
        sans-serif;
    }

    .container {
      width: min(1440px, 94%);
      margin: 0 auto;
      padding: 36px 0 60px;
    }

    header {
      display: flex;
      justify-content: space-between;
      gap: 24px;
      align-items: flex-end;
      margin-bottom: 28px;
    }

    .eyebrow {
      margin: 0 0 8px;
      color: var(--accent);
      font-weight: 700;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      font-size: 12px;
    }

    h1 {
      margin: 0;
      font-size: clamp(30px, 5vw, 52px);
      letter-spacing: -0.04em;
    }

    .subtitle {
      margin: 10px 0 0;
      color: var(--muted);
      line-height: 1.6;
    }

    .execution-date {
      color: var(--muted);
      text-align: right;
      line-height: 1.5;
      white-space: nowrap;
    }

    .cards {
      display: grid;
      grid-template-columns:
        repeat(5, minmax(150px, 1fr));
      gap: 16px;
      margin-bottom: 24px;
    }

    .card,
    .panel {
      background:
        linear-gradient(
          145deg,
          rgba(255, 255, 255, 0.035),
          transparent
        ),
        var(--surface);
      border: 1px solid var(--border);
      border-radius: 18px;
      box-shadow:
        0 16px 45px rgba(0, 0, 0, 0.24);
    }

    .card {
      padding: 22px;
    }

    .card-label {
      color: var(--muted);
      font-size: 13px;
      margin-bottom: 12px;
    }

    .card-value {
      font-size: 34px;
      font-weight: 800;
      letter-spacing: -0.04em;
    }

    .card-detail {
      color: var(--muted);
      margin-top: 7px;
      font-size: 12px;
    }

    .success-text {
      color: var(--success);
    }

    .danger-text {
      color: var(--danger);
    }

    .warning-text {
      color: var(--warning);
    }

    .grid {
      display: grid;
      grid-template-columns:
        repeat(3, minmax(0, 1fr));
      gap: 18px;
      margin-bottom: 24px;
    }

    .panel {
      padding: 24px;
    }

    .panel h2 {
      margin: 0 0 22px;
      font-size: 18px;
    }

    .bar-row {
      margin-bottom: 18px;
    }

    .bar-row:last-child {
      margin-bottom: 0;
    }

    .bar-header {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 8px;
      color: var(--muted);
      font-size: 13px;
    }

    .bar-header strong {
      color: var(--text);
    }

    .bar-track {
      height: 9px;
      overflow: hidden;
      background: #242c41;
      border-radius: 999px;
    }

    .bar-value {
      height: 100%;
      min-width: 5px;
      border-radius: inherit;
      background:
        linear-gradient(
          90deg,
          var(--accent),
          #a478ff
        );
    }

    .progress-panel {
      margin-bottom: 24px;
    }

    .progress-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 16px;
      margin-bottom: 14px;
    }

    .progress-header strong {
      font-size: 24px;
    }

    .progress-track {
      height: 17px;
      overflow: hidden;
      border-radius: 999px;
      background: #242c41;
    }

    .progress-value {
      height: 100%;
      border-radius: inherit;
      background:
        linear-gradient(
          90deg,
          var(--success),
          #67e5af
        );
    }

    .table-panel {
      overflow: hidden;
      padding: 0;
    }

    .table-title {
      padding: 24px 24px 0;
    }

    .table-wrapper {
      overflow-x: auto;
      padding: 0 24px 24px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      min-width: 920px;
    }

    th,
    td {
      text-align: left;
      padding: 14px 12px;
      border-bottom: 1px solid var(--border);
      vertical-align: top;
    }

    th {
      color: var(--muted);
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
    }

    td {
      font-size: 13px;
    }

    .status {
      display: inline-flex;
      border-radius: 999px;
      padding: 6px 10px;
      font-size: 12px;
      font-weight: 700;
    }

    .status.passed {
      color: #9ff0cb;
      background: rgba(37, 194, 129, 0.15);
    }

    .status.failed {
      color: #ffadb7;
      background: rgba(239, 91, 108, 0.15);
    }

    .status.flaky {
      color: #ffdaa1;
      background: rgba(242, 184, 75, 0.15);
    }

    .status.skipped,
    .status.not-run {
      color: #c3cce1;
      background: rgba(130, 144, 173, 0.15);
    }

    footer {
      color: var(--muted);
      text-align: center;
      margin-top: 28px;
      font-size: 12px;
    }

    @media (max-width: 1050px) {
      .cards {
        grid-template-columns:
          repeat(2, minmax(160px, 1fr));
      }

      .grid {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 650px) {
      header {
        display: block;
      }

      .execution-date {
        margin-top: 16px;
        text-align: left;
        white-space: normal;
      }

      .cards {
        grid-template-columns: 1fr;
      }

      .container {
        width: 92%;
      }
    }
  </style>
</head>

<body>
  <main class="container">
    <header>
      <div>
        <p class="eyebrow">
          Quality Engineering
        </p>

        <h1>
          Marvel Rivals Dashboard
        </h1>

        <p class="subtitle">
          Indicadores gerados automaticamente
          a partir da última execução do Playwright.
        </p>
      </div>

      <div class="execution-date">
        <strong>Última atualização</strong><br>
        ${escaparHtml(dataGeracao)}
      </div>
    </header>

    <section class="cards">
      <article class="card">
        <div class="card-label">
          Cenários catalogados
        </div>

        <div class="card-value">
          ${linhas.length}
        </div>

        <div class="card-detail">
          Planejamento total
        </div>
      </article>

      <article class="card">
        <div class="card-label">
          Aprovados
        </div>

        <div class="card-value success-text">
          ${aprovados}
        </div>

        <div class="card-detail">
          Execuções bem-sucedidas
        </div>
      </article>

      <article class="card">
        <div class="card-label">
          Reprovados
        </div>

        <div class="card-value danger-text">
          ${reprovados}
        </div>

        <div class="card-detail">
          Necessitam análise
        </div>
      </article>

      <article class="card">
        <div class="card-label">
          Instáveis
        </div>

        <div class="card-value warning-text">
          ${instaveis}
        </div>

        <div class="card-detail">
          Flaky ou interrompidos
        </div>
      </article>

      <article class="card">
        <div class="card-label">
          Taxa de sucesso
        </div>

        <div class="card-value">
          ${taxaSucesso.toFixed(1).replace('.', ',')}%
        </div>

        <div class="card-detail">
          Sobre cenários executados
        </div>
      </article>
    </section>

    <section class="panel progress-panel">
      <div class="progress-header">
        <div>
          <h2>Saúde da execução</h2>

          <span class="subtitle">
            ${executados.length} executado(s) e
            ${naoExecutados} sem resultado ou não aplicável.
          </span>
        </div>

        <strong>
          ${taxaSucesso.toFixed(1).replace('.', ',')}%
        </strong>
      </div>

      <div class="progress-track">
        <div
          class="progress-value"
          style="width: ${taxaSucesso}%"
        ></div>
      </div>
    </section>

    <section class="cards">
      <article class="card">
        <div class="card-label">
          Tempo total
        </div>

        <div class="card-value">
          ${formatarDuracao(duracaoTotal)}
        </div>
      </article>

      <article class="card">
        <div class="card-label">
          Tempo médio
        </div>

        <div class="card-value">
          ${formatarDuracao(tempoMedio)}
        </div>
      </article>

      <article class="card">
        <div class="card-label">
          Teste mais lento
        </div>

        <div class="card-value" style="font-size: 22px">
          ${escaparHtml(maisLento?.id || '-')}
        </div>

        <div class="card-detail">
          ${maisLento
            ? formatarDuracao(maisLento.duracao)
            : '-'
        }
        </div>
      </article>

      <article class="card">
        <div class="card-label">
          Não executados
        </div>

        <div class="card-value">
          ${naoExecutados}
        </div>
      </article>

      <article class="card">
        <div class="card-label">
          Navegadores
        </div>

        <div class="card-value" style="font-size: 18px">
          ${escaparHtml(
            [
                ...new Set(
                    linhas.flatMap((linha) =>
                        linha.navegadores === '-'
                            ? []
                            : linha.navegadores.split(', '),
                    ),
                ),
            ].join(', ') || '-',
        )}
        </div>
      </article>
    </section>

    <section class="grid">
      <article class="panel">
        <h2>Cenários por camada</h2>
        ${gerarBarras(porCamada)}
      </article>

      <article class="panel">
        <h2>Cenários por prioridade</h2>
        ${gerarBarras(porPrioridade)}
      </article>

      <article class="panel">
        <h2>Cenários por categoria</h2>
        ${gerarBarras(porCategoria)}
      </article>
    </section>

    <section class="panel table-panel">
      <div class="table-title">
        <h2>Resultado detalhado</h2>
      </div>

      <div class="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Cenário</th>
              <th>Camada</th>
              <th>Prioridade</th>
              <th>Status</th>
              <th>Duração</th>
              <th>Navegador</th>
            </tr>
          </thead>

          <tbody>
            ${linhasTabela}
          </tbody>
        </table>
      </div>
    </section>

    <footer>
      Gerado automaticamente por
      Marvel Rivals Quality Engineering.
    </footer>
  </main>
</body>
</html>
  `;

    fs.mkdirSync(
        path.dirname(caminhoDashboard),
        {
            recursive: true,
        },
    );

    fs.writeFileSync(
        caminhoDashboard,
        html,
        'utf8',
    );

    console.log(
        `✅ Dashboard gerado em: ${caminhoDashboard}`,
    );

    console.log(
        `📊 ${aprovados} aprovado(s), ` +
        `${reprovados} reprovado(s), ` +
        `${instaveis} instável(is).`,
    );
}

try {
    gerarDashboard();
} catch (erro) {
    console.error(
        '❌ Não foi possível gerar o dashboard:',
    );

    console.error(
        erro instanceof Error
            ? erro.message
            : erro,
    );

    process.exitCode = 1;
}