// Run with `node --test`. No package install, network access or provider calls.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { resolve, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../skills/herder-mode/', import.meta.url));
const read = f => readFileSync(resolve(root,f), 'utf8');
const core = read('SKILL.md');
const files = readdirSync(root, {recursive:true}).filter(p => p.endsWith('.md'));

test('the entry point is discoverable and stays lightweight', () => {
  assert.match(core, /^---\nname: "herder-mode"\ndescription: "[^\n]+"\n---\n/);
  assert.ok(core.trim().split(/\s+/).length < 650);
});

test('every bundled instruction is reachable; relative links resolve inside the skill', () => {
  const seen = new Set(['SKILL.md']);
  for (const file of seen) {
    for (const [,ref] of read(file).matchAll(/\]\(([^)]+)\)/g)) {
      if (ref.startsWith('https://')) continue;
      const target = relative(root, resolve(root, dirname(file), ref));
      assert.ok(!target.startsWith('..') && files.includes(target), `${file} -> ${ref}`);
      seen.add(target);
    }
  }
  assert.deepEqual([...seen].sort(), [...files].sort());
});

test('the ten engineering principles are present in order', () => {
  const labels = [...core.matchAll(/^\d+\. \*\*([^.]+)\.\*\*/gm)].map(m => m[1]);
  assert.deepEqual(labels, [
    'Outcome over implementation', 'Think before building', 'Delegate intelligently',
    'Independent reasoning', 'Cross-provider verification', 'Evidence over confidence',
    'Context discipline', 'Simplicity by default', 'Adaptive execution', 'Ownership',
  ]);
});

test('T3 owns execution and the skill does not hardcode a personal toolchain', () => {
  const adapter = 'adapters/t3code.md';
  assert.match(read(adapter), /orchestrator_capabilities/);
  for (const f of files) {
    if (f !== adapter) assert.doesNotMatch(read(f), /orchestrator_capabilities/);
    assert.doesNotMatch(read(f), /delegate_task|task_status|task_cancel|\b(?:Aside|Pencil|agent-device)\b|\/(?:Users|Volumes)\//);
  }
});

test('preferences cover five worker roles without replacing the parent', () => {
  const routing = read('models.md');
  assert.match(routing, /current task > current conversation > personal defaults > auto/);
  const roles = routing.match(/Worker roles: ([^.]+)/)[1];
  assert.deepEqual(roles.match(/[a-z]+/g), ['plan', 'implement', 'ui', 'review', 'verify']);
});
