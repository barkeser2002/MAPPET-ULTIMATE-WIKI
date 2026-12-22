# mask.js — getView() (satır 662)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- ekran durumu
function getView(name)
{
    var v = {pg: "", f: {}, pn: {}, "in": {}, cur: [], msg: "", mok: 1, slot: -1, sig: ""};
    var raw = mappet.get(NS + "v." + name);

    if (raw !== null && raw !== undefined)
    {
        try
        {
            var o = JSON.parse(String(raw));

            for (var k in o) v[k] = o[k];
        }
        catch (e) {}
    }

    return v;
}
```
