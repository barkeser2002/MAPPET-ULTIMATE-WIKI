# thanosay.js — gnum() (satır 73)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function gnum(key)
{
    var v = mappet.get(key);

    return (v === null || v === undefined) ? 0 : Number(v);
}
```
