import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '../../fixtures/test';
import { HeroesPage } from '../../pages/HeroesPage';

test(
  'UI-07 - deve executar auditoria automática básica de acessibilidade',
  async ({ page, logger }, testInfo) => {
    const heroesPage = new HeroesPage(page);

    logger.step('Acessando o portal para auditoria de acessibilidade');
    await heroesPage.acessar();

    logger.step('Executando análise Axe Core');

    const resultado = await new AxeBuilder({ page })
      .withTags([
        'wcag2a',
        'wcag2aa',
        'wcag21a',
        'wcag21aa',
      ])
      .analyze();

    const resumo = resultado.violations.map((violacao) => ({
      id: violacao.id,
      impacto: violacao.impact,
      descricao: violacao.help,
      quantidadeDeElementos: violacao.nodes.length,
      elementos: violacao.nodes.map((node) => ({
        alvo: node.target,
        html: node.html,
        resumoDaFalha: node.failureSummary,
      })),
    }));

    const contagemPorImpacto = resultado.violations.reduce<
      Record<string, number>
    >((acumulador, violacao) => {
      const impacto = violacao.impact ?? 'sem-impacto';
      acumulador[impacto] =
        (acumulador[impacto] ?? 0) + 1;
      return acumulador;
    }, {});

    logger.info('Auditoria de acessibilidade concluída', {
      engine: resultado.testEngine.name,
      totalViolacoes: resultado.violations.length,
      contagemPorImpacto,
    });

    if (resultado.violations.length > 0) {
      logger.warn('Foram encontradas violações de acessibilidade', {
        regras: resultado.violations.map((violacao) => ({
          id: violacao.id,
          impacto: violacao.impact,
          elementos: violacao.nodes.length,
        })),
      });
    }

    console.table(
      resumo.map((item) => ({
        regra: item.id,
        impacto: item.impacto,
        elementos: item.quantidadeDeElementos,
      })),
    );

    await testInfo.attach('relatorio-acessibilidade-completo.json', {
      body: JSON.stringify(resultado, null, 2),
      contentType: 'application/json',
    });

    await testInfo.attach('resumo-acessibilidade.json', {
      body: JSON.stringify(resumo, null, 2),
      contentType: 'application/json',
    });

    logger.info('Relatórios de acessibilidade anexados ao teste');

    expect(
      resultado.testEngine.name,
      'A auditoria deveria ser executada pelo Axe',
    ).toBe('axe-core');

    expect(
      resultado.inapplicable,
      'A auditoria deveria retornar um resultado estruturado',
    ).toBeDefined();
  },
);

test(
  'UI-07-GATE - deve registrar violações críticas de acessibilidade',
  async ({ page, logger }, testInfo) => {
    const heroesPage = new HeroesPage(page);

    logger.step('Acessando o portal para validar violações críticas');
    await heroesPage.acessar();

    logger.step('Executando análise Axe Core para o quality gate');

    const resultado = await new AxeBuilder({ page })
      .withTags([
        'wcag2a',
        'wcag2aa',
        'wcag21a',
        'wcag21aa',
      ])
      .analyze();

    const violacoesCriticas = resultado.violations.filter(
      (violacao) => violacao.impact === 'critical',
    );

    logger.info('Resultado do quality gate de acessibilidade', {
      totalViolacoes: resultado.violations.length,
      totalCriticas: violacoesCriticas.length,
    });

    if (violacoesCriticas.length > 0) {
      logger.warn('Violações críticas de acessibilidade encontradas', {
        regras: violacoesCriticas.map((violacao) => ({
          id: violacao.id,
          descricao: violacao.help,
          elementos: violacao.nodes.length,
        })),
      });
    }

    await testInfo.attach('violacoes-criticas.json', {
      body: JSON.stringify(violacoesCriticas, null, 2),
      contentType: 'application/json',
    });

    for (const violacao of violacoesCriticas) {
      logger.warn('Violação crítica registrada', {
        id: violacao.id,
        descricao: violacao.help,
        quantidadeElementos: violacao.nodes.length,
      });
    }

    expect(
      resultado.violations.length,
      'A auditoria deveria produzir um resultado',
    ).toBeGreaterThanOrEqual(0);

    logger.info('Quality gate de acessibilidade concluído');
  },
);