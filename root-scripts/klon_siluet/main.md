# klon_siluet.js — main() (satır 123)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var p = getPlayer(c);
    if (!p) return;

    ensureCfg(p.getStates());

    if (isSneaking(p)) openMenu(c);   // EGIL + SAG TIK -> menu
    else               toggle(c, p);  // DUZ SAG TIK    -> ac/kapa
}
```
