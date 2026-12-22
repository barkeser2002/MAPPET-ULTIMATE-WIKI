# amasyalimentalhistory.js — etiket() (satır 1225)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function etiket(B, t, x, y, w, renk)
{
    var l = B.ui.label(t);

    yer(l, x, y, w, 12);
    l.color(renk === undefined ? C_SOLUK : renk).labelAnchor(0, 0.5);

    return l;
}
```
