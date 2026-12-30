// Runs against the built output (lib/esm), so build first: `npm run build && npm test`.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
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
  assert.match(text, /owl:versionInfo "1\.2\.0"/);
  assert.match(text, /vann:preferredNamespacePrefix "access"/);
  assert.match(text, /^access:Viewer /m);
  assert.match(text, /^access:AccessGrant /m);
});

test('the shapes file ships beside the data', () => {
  assert.ok(existsSync(new URL('../lib/esm/data/access.shapes.ttl', import.meta.url)));
});

const shapesText = () =>
  readFileSync(new URL('../lib/esm/data/access.shapes.ttl', import.meta.url), 'utf8');
const term = (text, name) => {
  const start = text.indexOf(`\naccess:${name} `);
  assert.ok(start >= 0, `access:${name} is defined`);
  const end = text.indexOf(' .\n', start);
  return text.slice(start, end);
};

test('both files carry one version, after 1.1.1', async () => {
  const [text] = await loadData();
  const shapes = shapesText();
  for (const t of [text, shapes]) {
    assert.match(t, /owl:versionInfo "1\.2\.0"/);
    assert.match(t, /owl:priorVersion <https:\/\/linked\.cm\/ont\/access\/(shapes\/)?1\.1\.1>/);
  }
});

test('review and onBranch belong to no one rule kind', async () => {
  const [text] = await loadData();
  for (const name of ['review', 'onBranch']) {
    const t = term(text, name);
    assert.doesNotMatch(t, /rdfs:domain/);
    assert.match(t, /odrl:Permission/);
  }
});

test('a permission is validated for review and onBranch', () => {
  const shapes = shapesText();
  const permission = term(shapes, 'PermissionShape');
  assert.match(permission, /access:PermissionReviewShape/);
  assert.match(permission, /access:PermissionOnBranchShape/);
  assert.match(term(shapes, 'PermissionReviewShape'), /sh:datatype xsd:boolean/);
  assert.match(term(shapes, 'PermissionOnBranchShape'), /sh:in \( "main" \)/);
  assert.match(term(shapes, 'AuthorizationBranchScopeShape'), /sh:path access:scope/);
});

test('a permission on a shape with no fields covers its type alone', async () => {
  const [text] = await loadData();
  assert.doesNotMatch(text, /every predicate when it declares none/);
  assert.match(text, /covers rdf:type alone/);
});

test('the terms beyond grants are in the vocabulary', async () => {
  const [text] = await loadData();
  assert.equal(access.AuditView.id, `${ACCESS}AuditView`);
  assert.equal(access.AuditedShape.id, `${ACCESS}AuditedShape`);
  assert.equal(access.includeSubShapes.id, `${ACCESS}includeSubShapes`);
  assert.equal(access.unlisted.id, `${ACCESS}unlisted`);
  assert.equal(access.audit.id, `${ACCESS}audit`);
  assert.equal(access.rulesApproval.id, `${ACCESS}rulesApproval`);
  assert.match(term(text, 'AuditView'), /rdfs:subClassOf acl:Access/);
  for (const name of ['includeSubShapes', 'unlisted', 'audit', 'rulesApproval']) {
    assert.match(term(text, name), /rdfs:range xsd:boolean/);
  }
  assert.match(term(text, 'unlisted'), /rdfs:domain odrl:Prohibition/);
  assert.doesNotMatch(term(text, 'includeSubShapes'), /rdfs:domain/);
  assert.match(term(text, 'audit'), /rdfs:domain access:AuditedShape/);
  // An audited shape carries access:scope too: no rule domain.
  assert.doesNotMatch(term(text, 'scope'), /rdfs:domain/);
  assert.match(text, /acl:Control as a permission's odrl:action/);
});

test('the shapes validate grants and close their forms to the terms beyond them', () => {
  const shapes = shapesText();
  assert.match(term(shapes, 'PermissionShape'), /sh:closed true/);
  for (const name of ['AuthorizationModeShape', 'PermissionActionShape']) {
    assert.doesNotMatch(term(shapes, name), /AuditView/);
  }
  assert.doesNotMatch(term(shapes, 'PermissionActionShape'), /acl:Control/);
  const body = shapes.split('\n').filter((l) => !l.startsWith('#')).join('\n');
  assert.doesNotMatch(body, /access:(includeSubShapes|unlisted|audit|rulesApproval|AuditedShape)\b/);
});
