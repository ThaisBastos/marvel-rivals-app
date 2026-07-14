import heroesFixture from '../fixtures/api/heroes.json';
import heroDetailsFixture from '../fixtures/api/hero-details.json';

export type MockResponse<T> = {
    status: number;
    body: T;
    durationMs: number;
};

export class MarvelApiMock {
    async listarHerois(options?: {
        semResultados?: boolean;
        delayMs?: number;
    }): Promise<MockResponse<typeof heroesFixture>> {
        const inicio = Date.now();

        if (options?.delayMs) {
            await this.delay(options.delayMs);
        }

        return {
            status: 200,
            body: options?.semResultados
                ? {
                    status: 'success',
                    heroes: [],
                }
                : structuredClone(heroesFixture),
            durationMs: Date.now() - inicio,
        };
    }

    async buscarHeroi(query: string): Promise<
        MockResponse<
            | typeof heroesFixture
            | {
                status: string;
                heroes: [];
                message?: string;
            }
        >
    > {
        const termo = query.trim().toLowerCase();

        if (!termo) {
            return {
                status: 400,
                body: {
                    status: 'error',
                    heroes: [],
                    message: 'Search query is required',
                },
                durationMs: 0,
            };
        }

        const resultados = heroesFixture.heroes.filter((hero) =>
            hero.name.toLowerCase().includes(termo),
        );

        if (resultados.length === 0) {
            return {
                status: 404,
                body: {
                    status: 'error',
                    heroes: [],
                    message: 'Hero not found',
                },
                durationMs: 0,
            };
        }

        return {
            status: 200,
            body: {
                status: 'success',
                heroes: resultados,
            },
            durationMs: 0,
        };
    }

    async obterDetalhe(
        query: string,
        options?: {
            camposNulos?: boolean;
        },
    ): Promise<
        MockResponse<
            | typeof heroDetailsFixture
            | {
                status: string;
                message: string;
            }
        >
    > {
        const termo = query.trim().toLowerCase();

        const encontrado =
            termo === 'iron man' ||
            termo === 'hero_001';

        if (!encontrado) {
            return {
                status: 404,
                body: {
                    status: 'error',
                    message: 'Hero not found',
                },
                durationMs: 0,
            };
        }

        const body = structuredClone(heroDetailsFixture);

        if (options?.camposNulos) {
            body.real_name = null as unknown as string;
            body.bio = null as unknown as string;
            body.lore = null as unknown as string;
            body.abilities[0].transformation_id = null;
        }

        return {
            status: 200,
            body,
            durationMs: 0,
        };
    }

    private async delay(milliseconds: number): Promise<void> {
        await new Promise((resolve) =>
            setTimeout(resolve, milliseconds),
        );
    }
}