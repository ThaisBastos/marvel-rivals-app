const { spawnSync } = require('node:child_process');

const comando =
  process.platform === 'win32'
    ? 'npx.cmd'
    : 'npx';

const resultado = spawnSync(
  comando,
  [
    'playwright',
    'test',
    'tests/ui',
    '--project=chromium',
  ],
  {
    stdio: 'inherit',
    shell: false,
  },
);

const matriz = spawnSync(
  process.execPath,
  ['scripts/gerar-matriz.cjs'],
  {
    stdio: 'inherit',
    shell: false,
  },
);

if (matriz.status !== 0) {
  process.exit(matriz.status ?? 1);
}

process.exit(resultado.status ?? 1);