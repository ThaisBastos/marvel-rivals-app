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

const caminhoMatriz = path.join(
    raiz,
    'docs',
    'matriz-de-cenarios.md',
);

function lerJson(caminho, descricao) {
    if (!fs.existsSync(caminho)) {
        throw new Error(
            `${descricao} não encontrado em: ${caminho}`,
        );
    }

    return JSON.parse(fs.readFileSync(caminho, 'utf8'));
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

function normalizarStatus(statuses) {
    if (statuses.includes('failed')) {
        return {
            ordem: 1,
            status: '❌ Reprovado',
        };
    }

    if (
        statuses.includes('flaky') ||
        statuses.includes('interrupted') ||
        statuses.includes('timedOut')
    ) {
        return {
            ordem: 2,
            status: '⚠️ Instável',
        };
    }

    if (statuses.includes('passed')) {
        return {
            ordem: 3,
            status: '✅ Aprovado',
        };
    }

    if (statuses.includes('skipped')) {
        return {
            ordem: 4,
            status: '⏭️ Não executado',
        };
    }

    return {
        ordem: 5,
        status: '➖ Sem resultado',
    };
}

function escaparMarkdown(valor) {
    return String(valor ?? '')
        .replace(/\|/g, '\\|')
        .replace(/\r?\n/g, ' ');
}

function formatarCriteriosAceitacao(criterios) {
    if (!Array.isArray(criterios) || criterios.length === 0) {
        return '-';
    }

    return criterios
        .map((criterio) => `• ${escaparMarkdown(criterio)}`)
        .join('<br>');
}

function formatarDuracao(milissegundos) {
    if (!milissegundos) {
        return '0,00 s';
    }

    return `${(milissegundos / 1000)
        .toFixed(2)
        .replace('.', ',')} s`;
}

function consolidarExecucao(relatorio) {
    const specs = coletarSpecs(relatorio.suites);
    const execucoes = new Map();

    for (const spec of specs) {
        const id = extrairId(spec.title);

        if (!id) {
            continue;
        }

        const testes = spec.tests ?? [];
        const statuses = [];
        let duracao = 0;
        const projetos = new Set();
        const erros = [];

        for (const teste of testes) {
            if (teste.projectName) {
                projetos.add(teste.projectName);
            }

            for (const resultado of teste.results ?? []) {
                statuses.push(resultado.status);
                duracao += resultado.duration ?? 0;

                for (const erro of resultado.errors ?? []) {
                    const mensagem =
                        erro.message ||
                        erro.value ||
                        'Erro sem mensagem';

                    erros.push(mensagem);
                }
            }
        }

        const resultadoNormalizado = normalizarStatus(statuses);

        const atual = execucoes.get(id);

        if (!atual || resultadoNormalizado.ordem < atual.ordem) {
            execucoes.set(id, {
                titulo: spec.title,
                status: resultadoNormalizado.status,
                ordem: resultadoNormalizado.ordem,
                duracao,
                projetos: [...projetos],
                erros,
            });
        } else {
            atual.duracao += duracao;

            for (const projeto of projetos) {
                if (!atual.projetos.includes(projeto)) {
                    atual.projetos.push(projeto);
                }
            }

            atual.erros.push(...erros);
        }
    }

    return execucoes;
}

function gerarResumo(linhas) {
    const total = linhas.length;
    const aprovados = linhas.filter(
        (linha) => linha.status === '✅ Aprovado',
    ).length;
    const reprovados = linhas.filter(
        (linha) => linha.status === '❌ Reprovado',
    ).length;
    const instaveis = linhas.filter(
        (linha) => linha.status === '⚠️ Instável',
    ).length;
    const naoExecutados = linhas.filter(
        (linha) =>
            linha.status === '⏭️ Não executado' ||
            linha.status === '➖ Sem resultado',
    ).length;

    const executados = aprovados + reprovados + instaveis;

    const taxaSucesso =
        executados > 0
            ? ((aprovados / executados) * 100)
                .toFixed(1)
                .replace('.', ',')
            : '0,0';

    return {
        total,
        aprovados,
        reprovados,
        instaveis,
        naoExecutados,
        taxaSucesso,
    };
}

function gerarMatriz() {
    const relatorio = lerJson(
        caminhoRelatorio,
        'Relatório JSON do Playwright',
    );

    const catalogo = lerJson(
        caminhoCatalogo,
        'Catálogo de cenários',
    );

    const execucoes = consolidarExecucao(relatorio);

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

            let status = execucao?.status ?? '➖ Sem resultado';

            if (
                cadastro.automatizar === 'Não' &&
                !execucao
            ) {
                status = '🚫 Não aplicável';
            }

            return {
                id,
                cenario:
                    cadastro.cenario ||
                    execucao?.titulo ||
                    'Cenário não cadastrado',
                camada: cadastro.camada || 'Não informada',
                funcionalidade:
                    cadastro.funcionalidade || 'Não informada',
                prioridade:
                    cadastro.prioridade || 'Não informada',
                automatizar:
                    cadastro.automatizar || 'Não informado',
                situacao:
                    cadastro.situacao || 'Não informada',
                criteriosAceitacao:
                    formatarCriteriosAceitacao(
                        cadastro.criteriosAceitacao,
                    ),
                status,
                duracao: formatarDuracao(
                    execucao?.duracao ?? 0,
                ),
                navegador:
                    execucao?.projetos?.join(', ') || '-',
                justificativa:
                    cadastro.justificativa ||
                    'Cadastrar justificativa no catálogo.',
            };
        });

    const resumo = gerarResumo(linhas);

    const dataGeracao = new Intl.DateTimeFormat(
        'pt-BR',
        {
            dateStyle: 'short',
            timeStyle: 'medium',
        },
    ).format(new Date());

    const markdown = `# Matriz de Cenários

> Documento gerado automaticamente a partir do catálogo de cenários e do relatório JSON do Playwright.  
> Os critérios de aceitação são lidos do campo criteriosAceitacao em docs/catalogo-cenarios.json.

**Última atualização:** ${dataGeracao}

## Resumo executivo

| Indicador | Resultado |
|---|---:|
| Total de cenários | ${resumo.total} |
| Aprovados | ${resumo.aprovados} |
| Reprovados | ${resumo.reprovados} |
| Instáveis | ${resumo.instaveis} |
| Não executados/não aplicáveis | ${resumo.naoExecutados} |
| Taxa de sucesso dos executados | ${resumo.taxaSucesso}% |

## Resultado por cenário

| ID | Cenário | Critérios de Aceitação / Asserts | Camada | Funcionalidade | Prioridade | Automatizar | Situação | Status da Execução | Duração | Navegador | Justificativa |
|---|---|---|---|---|---|---|---|---|---:|---|---|
${linhas
            .map(
                (linha) =>
                    `| ${escaparMarkdown(linha.id)} ` +
                    `| ${escaparMarkdown(linha.cenario)} ` +
                    `| ${linha.criteriosAceitacao} ` +
                    `| ${escaparMarkdown(linha.camada)} ` +
                    `| ${escaparMarkdown(linha.funcionalidade)} ` +
                    `| ${escaparMarkdown(linha.prioridade)} ` +
                    `| ${escaparMarkdown(linha.automatizar)} ` +
                    `| ${escaparMarkdown(linha.situacao)} ` +
                    `| ${escaparMarkdown(linha.status)} ` +
                    `| ${escaparMarkdown(linha.duracao)} ` +
                    `| ${escaparMarkdown(linha.navegador)} ` +
                    `| ${escaparMarkdown(linha.justificativa)} |`,
            )
            .join('\n')}

## Legenda

- ✅ **Aprovado:** cenário executado com sucesso.
- ❌ **Reprovado:** pelo menos uma execução falhou.
- ⚠️ **Instável:** cenário apresentou timeout, interrupção ou comportamento flutuante.
- ⏭️ **Não executado:** teste identificado, mas não executado.
- 🚫 **Não aplicável:** funcionalidade não encontrada ou cenário não aplicável ao portal.
- ➖ **Sem resultado:** cenário cadastrado, mas ausente no último relatório.

---

Este arquivo não deve ser atualizado manualmente.  
Altere o catálogo em \`docs/catalogo-cenarios.json\` e execute novamente o gerador.
`;

    fs.mkdirSync(path.dirname(caminhoMatriz), {
        recursive: true,
    });

    fs.writeFileSync(
        caminhoMatriz,
        markdown,
        'utf8',
    );

    console.log(
        `✅ Matriz gerada em: ${caminhoMatriz}`,
    );

    console.log(
        `📊 ${resumo.aprovados} aprovado(s), ` +
        `${resumo.reprovados} reprovado(s), ` +
        `${resumo.instaveis} instável(is).`,
    );
}

try {
    gerarMatriz();
} catch (erro) {
    console.error(
        '❌ Não foi possível gerar a matriz:',
    );

    console.error(
        erro instanceof Error
            ? erro.message
            : erro,
    );

    process.exitCode = 1;
}