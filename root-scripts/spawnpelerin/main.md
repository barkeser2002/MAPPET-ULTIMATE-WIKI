# spawnpelerin.js — main() (satır 1752)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        var st = p.getStates();

        if (kostumAcik(st) || kuyrukOku(p).length > 0) loopBaslat(c, p);

        var nav = getNav(p);

        nav.tab = "kostum";
        nav.toast = null;
        saveNav(p, nav);
        show(c, p, nav);
    }
    catch (err) { hataGoster(c, "main", err); }
}
```
