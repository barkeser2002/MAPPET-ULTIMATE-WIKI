# amasyalimentalhistory.js — alan() (satır 1269)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function alan(B, id, x, y, w, h)
{
    var t = B.ui.textarea(taslak(B, id)).id(id);

    yer(t, x, y, w, h);
    t.updateDelay(150);

    return t;
}
```
