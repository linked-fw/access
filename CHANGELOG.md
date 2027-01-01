# @_linked/access

## 1.2.1

### Patch Changes

- [#10](https://github.com/linked-fw/access/pull/10) [`4beb215`](https://github.com/linked-fw/access/commit/4beb2150e14d0873529bc6711631c480c07e3ad5) Thanks [@flyon](https://github.com/flyon)! - Publish the built package: 1.2.0 on npm holds no `lib/` (no vocabulary files, no module). `prepublishOnly` now builds before any publish.

## 1.2.0

### Minor Changes

- [#8](https://github.com/linked-fw/access/pull/8) [`8a77416`](https://github.com/linked-fw/access/commit/8a77416273f9e4e30aef011b0fabe5f4bad088a4) Thanks [@flyon](https://github.com/flyon)! - Terms beyond grants, for implementations that support them: `access:unlisted` (a prohibition's hidden fields left out of the lists of withheld fields), `access:includeSubShapes` (a permission or a prohibition also reaching the fields of the shapes extending its targets through `core:isExtending`), the mode `access:AuditView` (reading an audit log), `access:AuditedShape` with `access:audit` (a shape whose members' reads an audit log records), `access:rulesApproval` (changes to a workspace's rules approved before they apply) and `acl:Control` as a permission's action (delegating the management of rules over its target shapes). `access:scope` loses `rdfs:domain odrl:Rule`, since an audited shape carries it too. The shapes still validate grants alone and refuse these terms where they close a rule form. Both files are version 1.2.0, with `owl:priorVersion` 1.1.1.

## 1.1.1

### Patch Changes

- [#6](https://github.com/linked-fw/access/pull/6) [`31b5e06`](https://github.com/linked-fw/access/commit/31b5e067c0aa184093de7be60eb728770fbabc00) Thanks [@flyon](https://github.com/flyon)! - The ontology's comment on rules by shape: a permission covers the predicates its target shape declares with those of the shapes it extends through `core:isExtending`, and a shape that neither declares nor inherits a property shape covers `rdf:type` alone (it said every predicate). Both files are version 1.1.1, with `owl:priorVersion` the 1.1.0 ontology.

## 1.1.0

### Minor Changes

- [#4](https://github.com/linked-fw/access/pull/4) [`48c42ec`](https://github.com/linked-fw/access/commit/48c42ec88e9b77b11d21eabe175b926b827112a0) Thanks [@flyon](https://github.com/flyon)! - `access:review` and `access:onBranch` hold on an `odrl:Permission` as on an `acl:Authorization`: their `rdfs:domain` is dropped, `access:PermissionShape` accepts both (`access:PermissionReviewShape`, `access:PermissionOnBranchShape`), and a rule limited to a branch may name its dataset by `access:scope`. Both files are version 1.1.0, with `owl:priorVersion` the 1.0.0 ontology.

## 1.0.0

### Major Changes

- [#1](https://github.com/linked-fw/access/pull/1) [`e363ae4`](https://github.com/linked-fw/access/commit/e363ae4165c20ae97d4c74c8343c1bfc01787526) Thanks [@flyon](https://github.com/flyon)! - The access vocabulary 1.0.0 (`https://linked.cm/ont/access/`): modes and roles over Web Access Control, rules by SHACL shape in ODRL form, credentials, accounts and stored grants, with the shapes that validate rules.
