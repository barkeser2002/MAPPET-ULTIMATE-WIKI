# codemanmorph.js — oyuncuAl() (satır 71)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuAl(c) { try { var s = c.getSubject(); if (s && s.isPlayer()) return s; } catch (e) {} return null; }
```
