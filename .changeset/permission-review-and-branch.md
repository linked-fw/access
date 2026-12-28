---
"@_linked/access": minor
---

`access:review` and `access:onBranch` hold on an `odrl:Permission` as on an `acl:Authorization`: their `rdfs:domain` is dropped, `access:PermissionShape` accepts both (`access:PermissionReviewShape`, `access:PermissionOnBranchShape`), and a rule limited to a branch may name its dataset by `access:scope`. Both files are version 1.1.0, with `owl:priorVersion` the 1.0.0 ontology.
