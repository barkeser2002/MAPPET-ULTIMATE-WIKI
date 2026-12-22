# amasyalimentalhistory.js — metaOku() (satır 268)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function metaOku(c, ad)
{
    var m = jparse(SS(c).getString("mh_meta_" + lc(ad)), null);

    if (m === null || typeof m !== "object") m = {};

    var v = { r: 0, o: 0, ilk: 0, son: 0, sure: 0, ani: 0, say: {} };

    for (var k in v) if (m[k] === undefined) m[k] = v[k];

    return m;
}
```
