# klon_siluet.js — getPlayer() (satır 817)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function getPlayer(c)
{
    try { var s = c.getSubject(); if (s && s.isPlayer()) return s; } catch (e1) {}
    try { var p = c.getPlayer();  if (p) return p; }                catch (e2) {}

    return null;
}
```
