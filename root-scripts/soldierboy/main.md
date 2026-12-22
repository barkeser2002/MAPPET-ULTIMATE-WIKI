# soldierboy.js — main() (satır 1859)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    try
    {
        var p = oyuncuAl(c);

        if (p === null) return;

        if (sarjDevam(p.getStates()) || kuyrukOku(p).length > 0) loopBaslat(c, p);

        var nav = getNav(p);

        nav.tab = "rek";
        nav.toast = null;
        saveNav(p, nav);
        show(c, p, nav);
    }
    catch (err) { hataGoster(c, "main", err); }
}
```
