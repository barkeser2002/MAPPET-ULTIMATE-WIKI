# codemanmarket.js — oyuncuAl() (satır 52)

[← codemanmarket.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuAl(c) { try { var s = c.getSubject(); if (s && s.isPlayer()) return s; } catch (e) {} return null; }
```
