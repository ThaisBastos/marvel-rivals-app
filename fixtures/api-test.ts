import {
    expect,
    test as base,
} from '@playwright/test';

import { TestLogger } from '../utils/TestLogger';

type ApiFixtures = {
    logger: TestLogger;
};

export const test = base.extend<ApiFixtures>({
    logger: [
        async ({ }, use, testInfo) => {
            const logger = new TestLogger(testInfo);

            try {
                await use(logger);
            } catch (error) {
                logger.error(
                    'Exceção capturada no teste de API',
                    error,
                );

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