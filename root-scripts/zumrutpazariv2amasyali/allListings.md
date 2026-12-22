# zumrutpazariv2amasyali.js — allListings() (satır 365)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function allListings(st)
{
    var keys = Java.from(st.keys());
    var out = [];

    for (var i = 0; i < keys.length; i++)
    {
        var k = String(keys[i]);

        if (k.indexOf("market.l.") !== 0) continue;

        var l = getListing(st, k.substring(9));

        if (l) out.push(l);
    }

    return out;
}
```
