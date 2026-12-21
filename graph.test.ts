import assert from 'node:assert/strict';
import test from 'node:test';
import { deals, nodes, source, radius } from './data';
import { coreOther, equity, historicalEquity, labIds, labRelations, acquiredLabFundings, focusLayout } from './network';
import { auditLeads } from './audit';
import { acquiredLabs, companyLabs, moreLabLeads } from './expanded';

const records = [...equity, historicalEquity, ...coreOther, ...labRelations, ...acquiredLabFundings];

test('every displayed record has resolvable citation keys and valid public source links', () => {
  const keys = [...records.flatMap(x => x.refs), ...Object.values(nodes).flatMap(x => x.refs), ...deals.flatMap(x => x.sources), ...[...companyLabs, ...acquiredLabs, ...auditLeads, ...moreLabLeads].flatMap(x => x.refs)];
  for (const key of new Set(keys)) {
    assert.ok(source[key]?.label, `Missing source: ${key}`);
    const address = new URL(source[key].url);
    assert.ok(['https:', 'http:'].includes(address.protocol));
    assert.ok(!address.username && !address.password);
    assert.ok(!/(?:^|\.)localhost$/.test(address.hostname));
    for (const parameter of address.searchParams.keys()) assert.doesNotMatch(parameter, /^(access.?token|signature|.*-signature|api.?key)$/i);
  }
});

test('edges have distinct IDs, known endpoints, and bounded ownership weights', () => {
  assert.equal(new Set(records.map(r => r.id)).size, records.length);
  for (const edge of records) {
    assert.ok(nodes[edge.from], edge.from);
    assert.ok(nodes[edge.to], edge.to);
    if (edge.kind === 'equity') assert.ok((edge.pct ?? 0) > 0 && (edge.pct ?? 0) <= 100, edge.id);
    else assert.equal(edge.pct, undefined, edge.id);
  }
  const indexed = records.filter(r => r.kind === 'equity' || r.kind === 'investment');
  assert.equal(new Set(indexed.map(r => `${r.from}:${r.to}`)).size, 96);
  assert.equal(new Set(indexed.map(r => r.to)).size, 13);
});

test('corrected ownership and historical snapshots remain distinct', () => {
  assert.equal(companyLabs[0].name, 'Google DeepMind');
  assert.equal(companyLabs.length, 8);
  assert.deepEqual(acquiredLabs.map(({ parent, name }) => [parent, name]), [['AMD', 'World Labs'], ['SpaceX', 'xAI']]);
  assert.ok(!labIds.includes('worldlabs'));
  assert.ok(acquiredLabFundings.every(r => r.to === 'worldlabs'));
  assert.equal(labRelations.find(r => r.id === 'more-alibaba-moonshot')?.graphDate, 'FY2024');
  assert.equal(nodes.deepseek.b, null);
  assert.equal(nodes.moonshot.b, null);
});

test('focus layout fits all plotted nodes on both sizes', () => {
  for (const mobile of [true, false]) {
    for (const lab of labIds) {
      const edges = labRelations.filter(r => r.to === lab).slice(0, 11);
      const { xy, w, h } = focusLayout(mobile, lab, edges);
      assert.ok(xy[lab]);
      for (const [id, [x, y]] of Object.entries(xy)) {
        const r = radius(nodes[id].b);
        assert.ok(x - r >= 0 && x + r <= w && y - r >= 0 && y + r <= h, `${mobile} ${id}`);
      }
    }
  }
});

test('Desert Ant seed investors do not imply ownership or a valuation', () => {
  const round = labRelations.filter(r => r.to === 'desertant');
  assert.equal(nodes.desertant.b, null);
  assert.equal(round.length, 6);
  assert.equal(round.filter(r => r.label === 'Seed co-lead').length, 2);
  assert.ok(round.every(r => r.kind === 'investment' && r.pct === undefined && r.refs.includes('desertseed')));
});
