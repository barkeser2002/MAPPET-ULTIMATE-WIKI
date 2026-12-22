# spawn.js — main() (satır 1512)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        var st = p.getStates();

        if (auraAcik(st) || kuyrukOku(p).length > 0) loopBaslat(c, p);

        var nav = getNav(p);

        nav.tab = "guc";
        nav.toast = null;
        saveNav(p, nav);
        show(c, p, nav);
    }
    catch (err) { hataGoster(c, "main", err); }
}
```
