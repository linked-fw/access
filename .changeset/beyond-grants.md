---
"@_linked/access": minor
---

Terms beyond grants, for implementations that support them: `access:unlisted` (a prohibition's hidden fields left out of the lists of withheld fields), `access:includeSubShapes` (a permission or a prohibition also reaching the fields of the shapes extending its targets through `core:isExtending`), the mode `access:AuditView` (reading an audit log), `access:AuditedShape` with `access:audit` (a shape whose members' reads an audit log records), `access:rulesApproval` (changes to a workspace's rules approved before they apply) and `acl:Control` as a permission's action (delegating the management of rules over its target shapes). `access:scope` loses `rdfs:domain odrl:Rule`, since an audited shape carries it too. The shapes still validate grants alone and refuse these terms where they close a rule form. Both files are version 1.2.0, with `owl:priorVersion` 1.1.1.
