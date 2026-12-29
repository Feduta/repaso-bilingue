import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const validator = fileURLToPath(new URL('./validate-repository.mjs', import.meta.url));

function validate(link) {
  const directory = mkdtempSync(join(tmpdir(), 'repaso-document-links # '));
  try {
    mkdirSync(join(directory, 'docs'));
    for (const file of ['README.md', 'AGENTS.md', 'SECURITY.md', 'docs/architecture.md',
      'docs/contracts.md', 'docs/setup-status.md', 'docs/decisions.md', 'docs/assets.md']) {
      writeFileSync(join(directory, file), '# Test document\n\nSynthetic documentation used only to validate Markdown link handling.\n');
    }
    writeFileSync(join(directory, 'README.md'), `# Test document\n\nSynthetic documentation used only to validate Markdown link handling.\n${link}\n`);
    return spawnSync(process.execPath, [validator], { cwd: directory, encoding: 'utf8' });
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

test('external Markdown evidence is not checked as a local file, while valid local links work', () => {
  const result = validate('[Local](docs/assets.md#credits) [Source](https://github.com/example/project/blob/main/docs/assets.md#L5)');
  assert.equal(result.status, 0, result.stderr);
});

test('a missing local Markdown file still fails validation', () => {
  const result = validate('[Missing](docs/missing.md)');
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /Broken document link README.md: docs\/missing.md/);
});
