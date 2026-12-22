# Titanpoweramasyali.js — getView() (satır 512)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- ekran durumu
function getView(name)
{
    var v = {pg: "power", f: {}, pn: {}, "in": {}, cur: [], msg: "", mok: 1};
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
