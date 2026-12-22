# zihintasi.js — main() (satır 1531)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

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

        if (dongudeMi(p.getStates()) === false && (tutOku(p).length > 0 || kalkanVar(p.getStates()))) loopBaslat(c, p);

        var nav = getNav(p);

        nav.tab = "guc";
        nav.toast = null;
        saveNav(p, nav);
        show(c, p, nav);
    }
    catch (err) { hataGoster(c, "main", err); }
}
```
