// Runs against the built output (lib/esm), so build first: `npm run build && npm test`.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync} from 'node:fs';
import * as access from '../lib/esm/ontologies/access.js';
import {getRegisteredOntologies} from '@_linked/core/utils/Package';
import '../lib/esm/ontologies/index.js';

const ACCESS = 'https://linked.cm/ont/access/';
const registration = getRegisteredOntologies().find(
  (o) => o.packageName === '@_linked/access' && o.name === 'access',
);
const loadData = () => registration.load();

test('ontology registers the access namespace and prefix', () => {
  assert.equal(registration.namespace, ACCESS);
  assert.equal(registration.suggestedPrefix, 'access');
  assert.deepEqual(registration.files, ['../data/access.ttl']);
});

test('terms come from the vocabulary', () => {
  assert.equal(access.Viewer.id, `${ACCESS}Viewer`);
  assert.equal(access.AccessGrant.id, `${ACCESS}AccessGrant`);
});

test('ontology data is the vocabulary alone', async () => {
  const [text, ...rest] = await loadData();
  assert.equal(rest.length, 0);
  assert.match(text, /owl:versionInfo "1\.0\.0"/);
  assert.match(text, /vann:preferredNamespacePrefix "access"/);
  assert.match(text, /^access:Viewer /m);
  assert.match(text, /^access:AccessGrant /m);
});

test('the shapes file ships beside the data', () => {
  assert.ok(existsSync(new URL('../lib/esm/data/access.shapes.ttl', import.meta.url)));
});
