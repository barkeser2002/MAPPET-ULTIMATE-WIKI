# guctasi.js — gnum() (satır 74)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function gnum(key)
{
    var v = mappet.get(key);

    return (v === null || v === undefined) ? 0 : Number(v);
}
```
