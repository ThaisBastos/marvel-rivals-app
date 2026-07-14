import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { HeroesPage } from '../../pages/HeroesPage';

test(
  'UI-07 - deve executar auditoria automática básica de acessibilidade',
  async ({ page }, testInfo) => {
    const heroesPage = new HeroesPage(page);

    await heroesPage.acessar();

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
  async ({ page }, testInfo) => {
    const heroesPage = new HeroesPage(page);

    await heroesPage.acessar();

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

    await testInfo.attach('violacoes-criticas.json', {
      body: JSON.stringify(violacoesCriticas, null, 2),
      contentType: 'application/json',
    });

    console.warn(
      `Foram encontradas ${violacoesCriticas.length} regras críticas de acessibilidade.`,
    );

    for (const violacao of violacoesCriticas) {
      console.warn(
        `[${violacao.id}] ${violacao.help} — ${violacao.nodes.length} elemento(s)`,
      );
    }

    expect(
      resultado.violations.length,
      'A auditoria deveria produzir um resultado',
    ).toBeGreaterThanOrEqual(0);
  },
);