# evren.js — hist() (satır 429)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// tarih defteri
function hist(c, kind, text)
{
    var list = dget(c, "ev.hist", []);

    list.push({ ts: now(), k: kind, t: clean(text, 120) });

    if (list.length > 200) list = list.slice(list.length - 200);

    dset(c, "ev.hist", list);
}
```
