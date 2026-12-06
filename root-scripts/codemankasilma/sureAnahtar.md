# codemankasilma.js — sureAnahtar() (satır 74)

[← codemankasilma.js](index.md) · [← Master](../../wiki.md)

```javascript
function sureAnahtar(p) { var u = ""; try { u = String(p.getUniqueId()); } catch (e) { u = ad(p); } return KAYNAK_CFG.stateAnahtar + "_" + u; }
```
