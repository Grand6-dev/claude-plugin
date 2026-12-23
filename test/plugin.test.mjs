import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { test } from 'node:test';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');
const json = async (path) => JSON.parse(await read(path));

test('the plugin and the marketplace name the same plugin', async () => {
  const plugin = await json('.claude-plugin/plugin.json');
  const market = await json('.claude-plugin/marketplace.json');
  assert.deepEqual(market.plugins.map((p) => [p.name, p.source]), [[plugin.name, './']]);
});

test('every skill has its name and a description', async () => {
  const skills = await readdir(new URL('../skills/', import.meta.url));
  assert.equal(skills.length, 3);
  for (const skill of skills) {
    const text = await read(`skills/${skill}/SKILL.md`);
    assert.match(text, new RegExp(`^---\\nname: ${skill}\\ndescription: .{40,}\\n---`));
  }
});

test('the skills name only tools that the server has', async (t) => {
  const { url } = (await json('.mcp.json')).mcpServers.grand6;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'tools/list' }),
  });
  if (response.status === 429) return t.skip('the free limit is used up');
  const text = await response.text();
  const line = text.split('\n').find((l) => l.startsWith('data:'));
  const tools = JSON.parse(line ? line.slice(5) : text).result.tools.map((tool) => tool.name);
  for (const tool of ['safe_codes', 'list_entries', 'get_entry', 'places_near', 'map_link']) assert.ok(tools.includes(tool), tool);
});
