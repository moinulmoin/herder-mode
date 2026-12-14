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

test('host-specific tools stay in the adapter and the roster has all five roles', () => {
  const tools = ['orchestrator_capabilities','delegate_task','task_status','task_cancel'];
  const adapter = 'adapters/t3code.md';
  for (const name of tools) {
    assert.ok(read(adapter).includes(name));
    for (const f of files.filter(f => f !== adapter)) assert.ok(!read(f).includes(name), f);
  }
  const rows = read('models.md').split('\n').filter(s => s.startsWith('| ')).slice(2);
  assert.deepEqual(rows.map(row => row.split('|')[1].trim()), ['Plan or challenge','Implement','UI','Review','Verify']);
  for (const row of rows) assert.ok(row.split('|')[2].trim());
});
