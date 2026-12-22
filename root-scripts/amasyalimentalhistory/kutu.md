# amasyalimentalhistory.js — kutu() (satır 1259)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function kutu(B, id, x, y, w, maks)
{
    var t = B.ui.textbox(taslak(B, id), maks || 40).id(id);

    yer(t, x, y, w, 16);
    t.updateDelay(150);

    return t;
}
```
