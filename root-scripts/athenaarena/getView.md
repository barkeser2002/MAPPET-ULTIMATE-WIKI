# athenaarena.js — getView() (satır 967)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- ekran durumu
function getView(name)
{
    var v = {pg: "arena", sub: {}, pn: {}, f: {}, sel: {}, "in": {}, cur: [], msg: "", mok: 1,
             on: false, seenEv: 0, seenV: 0, seenTO: false, bid: 0, spec: 0, last: null};
    var raw = mappet.get("ar.v." + name);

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
