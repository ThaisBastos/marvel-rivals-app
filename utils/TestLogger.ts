import fs from 'node:fs/promises';
import { TestInfo } from '@playwright/test';

export type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';

export class TestLogger {
    private readonly entries: string[] = [];
    private readonly startedAt = Date.now();

    constructor(private readonly testInfo: TestInfo) {
        this.info('Início do cenário', {
            titulo: testInfo.title,
            arquivo: testInfo.file,
            projeto: testInfo.project.name,
            tentativa: testInfo.retry + 1,
        });
    }

    info(message: string, data?: unknown): void {
        this.write('INFO', message, data);
    }

    warn(message: string, data?: unknown): void {
        this.write('WARN', message, data);
    }

    error(message: string, data?: unknown): void {
        this.write('ERROR', message, data);
    }

    debug(message: string, data?: unknown): void {
        this.write('DEBUG', message, data);
    }

    step(message: string, data?: unknown): void {
        this.write('INFO', `ETAPA: ${message}`, data);
    }

    async finalize(): Promise<void> {
        const durationMs = Date.now() - this.startedAt;

        for (const error of this.testInfo.errors) {
            const message = error.message ?? 'Erro sem mensagem';

            if (/timeout/i.test(message)) {
                this.error('Timeout durante o cenário', {
                    message,
                    stack: error.stack,
                });
            } else if (
                /expect\(|toBe|toEqual|toContain|toHave|received|expected/i.test(
                    message,
                )
            ) {
                this.error('Falha de validação/assertion', {
                    message,
                    stack: error.stack,
                });
            } else {
                this.error('Exceção durante o cenário', {
                    message,
                    stack: error.stack,
                });
            }
        }

        this.info('Resumo da execução', {
            status: this.testInfo.status,
            statusEsperado: this.testInfo.expectedStatus,
            duracaoMs: durationMs,
            quantidadeErros: this.testInfo.errors.length,
        });

        const logPath = this.testInfo.outputPath('execution.log');

        await fs.writeFile(
            logPath,
            `${this.entries.join('\n')}\n`,
            'utf8',
        );

        await this.testInfo.attach('execution-log', {
            path: logPath,
            contentType: 'text/plain',
        });
    }

    private write(
        level: LogLevel,
        message: string,
        data?: unknown,
    ): void {
        const timestamp = new Date().toISOString();

        let entry = `[${timestamp}] [${level}] ${message}`;

        if (data !== undefined) {
            entry += ` | ${this.serialize(data)}`;
        }

        this.entries.push(entry);

        if (level === 'ERROR') {
            console.error(entry);
            return;
        }

        if (level === 'WARN') {
            console.warn(entry);
            return;
        }

        if (level === 'DEBUG') {
            return;
        }

        console.log(entry);
    }

    private serialize(data: unknown): string {
        if (data instanceof Error) {
            return JSON.stringify({
                name: data.name,
                message: data.message,
                stack: data.stack,
            });
        }

        try {
            return JSON.stringify(data);
        } catch {
            return String(data);
        }
    }
}