import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';
const required = ['README.md', 'AGENTS.md', 'SECURITY.md', 'docs/architecture.md',
  'docs/contracts.md', 'docs/setup-status.md', 'docs/decisions.md', 'docs/assets.md'];
for (const file of required) {
  assert(existsSync(file), `Missing ${file}`);
  const body = readFileSync(file, 'utf8');
  assert(body.trim().length > 40, `Empty or incomplete ${file}`);
  for (const match of body.matchAll(/\]\(([^)]+\.md)(?:#[^)]*)?\)/g)) {
    const resolved = new URL(match[1], new URL(file, `file://${process.cwd().replaceAll('\\', '/')}/`));
    assert(existsSync(resolved), `Broken document link ${file}: ${match[1]}`);
  }
}
console.log('Repository documentation and local Markdown links validated.');
