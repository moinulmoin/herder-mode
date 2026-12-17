// Run with `node --test`. No package install, network access or provider calls.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../skills/herder-mode/', import.meta.url));
const read = f => readFileSync(resolve(root,f), 'utf8');
const core = read('SKILL.md');
const files = readdirSync(root, {recursive:true}).filter(p => p.endsWith('.md'));

test('the entry point is discoverable and stays lightweight', () => {
  assert.match(core, /^---\nname: "herder-mode"\ndescription: "[^\n]+"\n---\n/);
  assert.ok(core.trim().split(/\s+/).length < 650);
});

test('the skill links directly to its only companion file', () => {
  assert.deepEqual(files.sort(), ['SKILL.md', 'preferences.md']);
  assert.match(core, /\[my preferences\]\(preferences\.md\)/);
  assert.ok(read('preferences.md').trim());
});

test('the ten engineering principles are present in order', () => {
  const labels = [...core.matchAll(/^\d+\. \*\*([^.]+)\.\*\*/gm)].map(m => m[1]);
  assert.deepEqual(labels, [
    'Outcome over implementation', 'Think before building', 'Delegate intelligently',
    'Independent reasoning', 'Cross-provider verification', 'Evidence over confidence',
    'Context discipline', 'Simplicity by default', 'Adaptive execution', 'Ownership',
  ]);
});

test('project overrides stay local unless a global save is explicit', () => {
  assert.match(core, /apply `\.herder\/preferences\.md` from the project root if present/);
  assert.match(core, /Session overrides take precedence/);
  assert.match(core, /“Remember this” saves only the requested overrides in the project file/);
  assert.match(core, /Change global defaults only on explicit request to save globally/);
});
