# codemankasilma.js — kirp() (satır 60)

[← codemankasilma.js](index.md) · [← Master](../../wiki.md)

```javascript
function kirp(s, maxW) { s = String(s); if (mGen(s) <= maxW) return s; while (s.length && mGen(s + "..") > maxW) s = s.substring(0, s.length - 1); return s + ".."; }
```
