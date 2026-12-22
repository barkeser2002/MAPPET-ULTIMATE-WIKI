# amasyalimentalhistory.js — cubuk() (satır 1306)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function cubuk(B, x, y, w, h, yuzde, renk)
{
    B.g.rect(x, y, w, h, argb(0x0a0714, 255));
    B.g.rect(x, y, Math.max(0, Math.floor(w * Math.min(100, yuzde) / 100)), h, argb(renk, 255));
    B.g.rect(x, y, w, 1, argb(C_CIZGI, 255));
}
```
