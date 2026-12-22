# thanosay.js — firlat() (satır 757)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function firlat(c) { var p = c.getSubject(); if (yetki(c, p)) { var r = throwMoon(c, p); if (!r.ok) say(p, r); } }
```
