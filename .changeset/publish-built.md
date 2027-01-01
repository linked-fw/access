---
"@_linked/access": patch
---

Publish the built package: 1.2.0 on npm holds no `lib/` (no vocabulary files, no module). `prepublishOnly` now builds before any publish.
