# doom.js — patlamaFx() (satır 423)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Renkli patlama: disa sacilan toz + kivilcim
function patlamaFx(w, q, yr, k)
{
    kure(w, k, q, yr * 0.5, 14);
    kure(w, RENK.beyaz, q, yr, 18);
    par(w, "fireworksSpark", q.x, q.y, q.z, 24, 0.2, 0.2, 0.2, 0.18);
    par(w, "explode", q.x, q.y, q.z, 8, yr * 0.3, yr * 0.3, yr * 0.3, 0.02);
}
```
