import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';

const vite = await createServer({
  appType: 'custom',
  configFile: false,
  optimizeDeps: { noDiscovery: true },
  server: { hmr: false, middlewareMode: true },
});

try {
  const builtGraph = JSON.parse(await readFile(new URL('../src/generated/nexus-graph.json', import.meta.url), 'utf8'));
  const ids = new Set(builtGraph.nodes.map(node => node.id));
  assert.ok(ids.size > 0, 'The shipped graph must contain notes');
  assert.equal(ids.size, builtGraph.nodes.length, 'Node IDs must be unique');
  const { normalizeNoteName, resolveWikiLink } = await vite.ssrLoadModule('/src/utils/markdownHelper.tsx');
  assert.equal(normalizeNoteName('J-Lens'), 'j-lens');
  assert.equal(normalizeNoteName('J++ Lens'), 'j-plus-plus-lens');
  assert.equal(normalizeNoteName('C++/A+B'), 'c-plus-plus/a-plus-b');
  const index = JSON.parse(await readFile(new URL('../src/generated/nexus-index.json', import.meta.url), 'utf8'));
  for (const note of index.notes.filter(note => note.displayName.includes('+'))) {
    assert.equal(resolveWikiLink(note.displayName, index.notes), note.fullPath);
    assert.ok(ids.has(note.fullPath), 'Plus-sign links must point to a graph node');
  }
  for (const node of builtGraph.nodes) {
    assert.ok(Number.isFinite(node.x) && Number.isFinite(node.y), 'Every node needs a precomputed position');
    assert.ok(!('vx' in node) && !('index' in node), 'Simulation internals must not be shipped');
  }
  for (const link of builtGraph.links) {
    assert.ok(ids.has(link.source) && ids.has(link.target), 'Links must retain valid string endpoints');
  }
  const { generateGraphData, getGraphLegendItems, graphGroupStyles } = await vite.ssrLoadModule('/src/utils/graphHelper.tsx');

  const notes = [
    {
      fullPath: 'horizon/ai/alpha',
      baseName: 'alpha',
      displayName: 'Alpha',
      moduleKey: '/Nexus/Horizon/AI/Alpha.md',
    },
    {
      fullPath: 'horizon/ai/beta',
      baseName: 'beta',
      displayName: 'Beta',
      moduleKey: '/Nexus/Horizon/AI/Beta.md',
    },
    {
      fullPath: 'people/gamma',
      baseName: 'gamma',
      displayName: 'Gamma',
      moduleKey: '/Nexus/People/Gamma.md',
    },
  ];

  const content = {
    '/Nexus/Horizon/AI/Alpha.md': '[[Beta]] appears twice: [[Beta#Details]]. Self-link: [[Alpha]].',
    '/Nexus/Horizon/AI/Beta.md': 'The reverse link [[Alpha]] should not create another edge.',
    '/Nexus/People/Gamma.md': 'An isolated note is still part of the global graph.',
  };

  const graph = generateGraphData(notes, content);

  assert.equal(graph.nodes.length, 3, 'Every note should appear in the graph');
  assert.equal(graph.links.length, 1, 'Repeated, reverse, and self-links should be collapsed');
  assert.deepEqual(graph.links[0], {
    source: 'horizon/ai/alpha',
    target: 'horizon/ai/beta',
  });
  assert.equal(graph.nodes.find((node) => node.id === 'horizon/ai/alpha')?.group, 'ai');
  assert.equal(graph.nodes.find((node) => node.id === 'people/gamma')?.group, 'people');
  assert.match(
    graph.nodes.find((node) => node.id === 'horizon/ai/alpha')?.color ?? '',
    /^#[0-9a-f]{6}$/i,
    'Graph colors should be valid hex colors',
  );
  assert.equal(
    new Set(graphGroupStyles.map(({ id }) => id)).size,
    graphGroupStyles.length,
    'Legend domains should be unique',
  );
  graphGroupStyles.forEach(({ label, color }) => {
    assert.ok(label.length > 0, 'Every legend domain should have a readable label');
    assert.match(color, /^#[0-9a-f]{6}$/i, 'Every legend domain should have a valid hex color');
  });
  assert.equal(
    graph.nodes.find((node) => node.group === 'ai')?.color,
    graphGroupStyles.find(({ id }) => id === 'ai')?.color,
    'Legend colors and node colors should share one source of truth',
  );
  const legendItems = getGraphLegendItems([
    ...graph.nodes,
    { group: 'ui' },
    { group: 'organizations' },
    { group: 'root' },
  ]);
  assert.deepEqual(
    legendItems.map(({ id, count }) => [id, count]),
    [['ai', 2], ['people', 1]],
    'Legend domains should exclude utility buckets and sort by descending note count',
  );

  console.log('Nexus graph data verification passed.');
} finally {
  await vite.close();
}
