# amasyalienerjiisini.js — main() (satır 1450)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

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

        var nav = getNav(p);

        nav.tab = "ctl";
        nav.toast = null;
        saveNav(p, nav);
        show(c, p, nav);
    }
    catch (err) { hataGoster(c, "main", err); }
}
```
