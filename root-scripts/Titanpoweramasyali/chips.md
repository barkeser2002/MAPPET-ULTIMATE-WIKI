# Titanpoweramasyali.js — chips() (satır 337)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function chips(col, X, key, opts, cur)
{
    var r = col.row(2);

    r.getCurrent().h(16);

    for (var i = 0; i < opts.length; i++)
    {
        r.button(opts[i][1]).id("flt." + key + "." + opts[i][0]).h(16).background(cur === opts[i][0] ? BTN.blue : 0x22303d);
    }
}
```
