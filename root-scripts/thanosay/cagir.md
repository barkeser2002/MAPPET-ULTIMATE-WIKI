# thanosay.js — cagir() (satır 756)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function cagir(c) { var p = c.getSubject(); if (yetki(c, p)) { var r = summon(c, p); if (!r.ok) say(p, r); } }
```
