# klon_siluet.js — resolvePlayer() (satır 825)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function resolvePlayer(ctx, name)
{
    try { var s = ctx.getSubject(); if (s && String(s.getName()) === name) return s; } catch (e1) {}
    try { var p = ctx.getPlayer();  if (p && String(p.getName()) === name) return p; } catch (e2) {}
    try { return ctx.getServer().getPlayer(name); }                                    catch (e3) {}

    return null;
}
```
