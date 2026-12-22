# kaosparcalama.js — main() (satır 1622)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    try
    {
        var p = c.getSubject();

        if (p === null || p === undefined || !p.isPlayer()) return;

        if (kayitOku(p).length > 0) loopBaslat(c, p);

        var nav = getNav(p);

        nav.tab = "buyu";
        nav.toast = null;
        saveNav(p, nav);
        show(c, p, nav);
    }
    catch (err) { hataGoster(c, "main", err); }
}
```
