# simbiyotkubbe.js — main() (satır 1155)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  G\u0130R\u0130\u015e NOKTALARI
// ---------------------------------------------------------------------
function main(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        var st = ST(c);

        if (aktifMi(st)) loopBaslat(c);

        var nav = { conf: 0 };

        saveNav(p, nav);
        show(c, p, nav);
    }
    catch (err) { hataGoster(c, "main", err); }
}
```
