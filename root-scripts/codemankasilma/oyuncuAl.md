# codemankasilma.js — oyuncuAl() (satır 51)

[← codemankasilma.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuAl(c) {
    try { var s = c.getSubject(); if (s && s.isPlayer()) return s; } catch (e) {}
    return null;
}
```
