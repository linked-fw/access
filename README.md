# @_linked/access

`@_linked/access` is the access rights vocabulary for Linked as an npm ontology package: Web Access Control modes and roles, rules by SHACL shape (ODRL), credentials, accounts and stored grants, with the SHACL shapes that validate rules.

## Terms

```ts
import * as access from '@_linked/access/ontologies/access';

access.Viewer.id; // 'https://linked.cm/ont/access/Viewer'
```

`ontologies/access` has one named export per term of the namespace `https://linked.cm/ont/access/`,
each an `{id}` with the term's full IRI. `ontologies/index` registers the ontology with its data and
the suggested prefix `access`; the package entry imports it. `linked generate-ontology` writes these
modules from the data (`package.json` `"linkedOntologies"`), and `linked build` fails when they are
stale; never edit them by hand.

## The data

- `src/data/access.ttl`: the vocabulary (version 1.2.0), terms only. Rules are
  `acl:Authorization`s over W3C Web Access Control (`acl:`, used unchanged) or `odrl:Permission`s
  whose targets are SHACL node shapes. The file defines the modes `Create`, `Edit`, `Delete`,
  `Structure`, `Branch`, `HistoryView`, `HistoryWrite`, `Execute` and `AuditView`; roles and the
  four built-in roles (`Owner`, `Admin`, `Editor`, `Viewer`); credentials; accounts; what a rule may
  carry beside its modes (proposals, a validity interval, a branch, the scope of an ODRL rule); the
  workspace's four-eyes and rules-approval settings; terms an implementation may support beyond
  grants (`property` and `unlisted` on an `odrl:Prohibition`, `includeSubShapes`, `AuditedShape`
  with `audit`); and stored grants (`AccessGrant`, `PolicyRegistry` and their properties), a policy
  repository's record of grants.
- `src/data/access.shapes.ttl`: the SHACL shapes that validate grants written with the vocabulary;
  the terms beyond grants are validated by the implementations that support them.
  It is shipped beside the data (`lib/esm/data/access.shapes.ttl`) and is not part of the
  ontology's registered data.

## Licence

MIT, see [LICENSE](LICENSE).
