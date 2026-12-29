# @_linked/access

## 1.1.0

### Minor Changes

- [#4](https://github.com/linked-fw/access/pull/4) [`48c42ec`](https://github.com/linked-fw/access/commit/48c42ec88e9b77b11d21eabe175b926b827112a0) Thanks [@flyon](https://github.com/flyon)! - `access:review` and `access:onBranch` hold on an `odrl:Permission` as on an `acl:Authorization`: their `rdfs:domain` is dropped, `access:PermissionShape` accepts both (`access:PermissionReviewShape`, `access:PermissionOnBranchShape`), and a rule limited to a branch may name its dataset by `access:scope`. Both files are version 1.1.0, with `owl:priorVersion` the 1.0.0 ontology.

## 1.0.0

### Major Changes

- [#1](https://github.com/linked-fw/access/pull/1) [`e363ae4`](https://github.com/linked-fw/access/commit/e363ae4165c20ae97d4c74c8343c1bfc01787526) Thanks [@flyon](https://github.com/flyon)! - The access vocabulary 1.0.0 (`https://linked.cm/ont/access/`): modes and roles over Web Access Control, rules by SHACL shape in ODRL form, credentials, accounts and stored grants, with the shapes that validate rules.
