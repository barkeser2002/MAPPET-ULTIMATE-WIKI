# evren.js — deliverMessages() (satır 2460)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// çevrimdışıyken biriken haberleri teslim et
function deliverMessages(c, p)
{
    var key = "ev.msg." + nk(p.getName());
    var list = dget(c, key, []);

    if (list.length === 0) return;

    for (var i = 0; i < list.length; i++)
    {
        try { p.send(SS + "6[EVREN] " + SS + "7" + fmtDate(list[i].ts) + " " + SS + "f" + list[i].t); }
        catch (e) { }
    }

    ddel(c, key);
}
```
