# Titanpoweramasyali.js — subTabs() (satır 349)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function subTabs(col, X, key, opts, cur)
{
    var r = col.row(3);

    r.getCurrent().h(18);

    for (var i = 0; i < opts.length; i++)
    {
        r.button(opts[i][1]).id("sub." + key + "." + opts[i][0]).h(18).background(cur === opts[i][0] ? BTN.gold : 0x22303d);
    }
}
```
