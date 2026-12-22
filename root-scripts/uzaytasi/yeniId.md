# uzaytasi.js — yeniId() (satır 208)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function yeniId()
{
    var n = ctlGet("seq", 0) + 1;

    ctlSet("seq", n);

    return n;
}
```
