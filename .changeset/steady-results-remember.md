---
'@mastra/libsql': patch
---

Fixed LibSQL snapshot serialization to preserve repeated result objects instead of removing them as circular references.
