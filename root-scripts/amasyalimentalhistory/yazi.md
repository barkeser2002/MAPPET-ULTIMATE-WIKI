# amasyalimentalhistory.js — yazi() (satır 1235)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function yazi(B, t, x, y, w, h)
{
    var l = B.ui.text(t);

    yer(l, x, y, w, h);
    l.color(C_YAZI);

    return l;
}
```
