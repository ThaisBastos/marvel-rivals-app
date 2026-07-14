import {
    expect,
    Page,
    Request,
    test as base,
} from '@playwright/test';

import { TestLogger } from '../utils/TestLogger';

type UiFixtures = {
    logger: TestLogger;
};

export const test = base.extend<UiFixtures>({
    logger: [
        async ({ page }, use, testInfo) => {
            const logger = new TestLogger(testInfo);

            configurarLogsDaPagina(page, logger);

            try {
                await use(logger);
            } catch (error) {
                logger.error('Exceção capturada pela fixture', error);
                throw error;
            } finally {
                await logger.finalize();
            }
        },
        {
            auto: true,
        },
    ],
});

export { expect };

function configurarLogsDaPagina(
    page: Page,
    logger: TestLogger,
): void {
    const requestStartTimes = new WeakMap<Request, number>();
    const limiteLentidaoMs = 3_000;

    page.on('request', (request) => {
        requestStartTimes.set(request, Date.now());
    });

    page.on('response', (response) => {
        const request = response.request();
        const startedAt = requestStartTimes.get(request);
        const durationMs = startedAt
            ? Date.now() - startedAt
            : undefined;

        if (
            durationMs !== undefined &&
            durationMs >= limiteLentidaoMs
        ) {
            logger.warn('Resposta acima do limite esperado', {
                method: request.method(),
                url: response.url(),
                status: response.status(),
                durationMs,
                limitMs: limiteLentidaoMs,
                resourceType: request.resourceType(),
            });
        }

        const status = response.status();

        if (status >= 500) {
            logger.error('Resposta HTTP com erro de servidor', {
                method: request.method(),
                url: response.url(),
                status,
                statusText: response.statusText(),
                resourceType: request.resourceType(),
            });

            return;
        }

        if (status >= 400) {
            logger.warn('Resposta HTTP com erro de cliente', {
                method: request.method(),
                url: response.url(),
                status,
                statusText: response.statusText(),
                resourceType: request.resourceType(),
            });
        }
    });

    page.on('requestfailed', (request) => {
        logger.error('Requisição falhou antes de receber resposta', {
            method: request.method(),
            url: request.url(),
            resourceType: request.resourceType(),
            failure: request.failure()?.errorText,
        });
    });

    page.on('console', (message) => {
        const data = {
            text: message.text(),
            location: message.location(),
        };

        if (message.type() === 'error') {
            logger.error('Erro no console do navegador', data);
            return;
        }

        if (message.type() === 'warning') {
            logger.warn('Alerta no console do navegador', data);
        }
    });

    page.on('pageerror', (error) => {
        logger.error('Erro JavaScript não tratado na página', {
            name: error.name,
            message: error.message,
            stack: error.stack,
            currentUrl: page.url(),
        });
    });

    page.on('crash', () => {
        logger.error('A página sofreu crash', {
            currentUrl: page.url(),
        });
    });

    page.on('close', () => {
        logger.debug('Página do navegador fechada');
    });
}