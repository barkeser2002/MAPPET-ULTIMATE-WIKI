# guctasi.js — setsGet() (satır 180)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function setsGet(st, uid)
{
    var o = jget(st, NS + "s." + uid, {});
    var d = function (k, def) { return o[k] === undefined ? def : o[k]; };

    return {pnF: d("pnF", 3), bmS: d("bmS", 4), slR: d("slR", 10), nvR: d("nvR", 22), ovL: d("ovL", 2)};
}
```
