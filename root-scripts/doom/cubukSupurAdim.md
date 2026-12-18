# doom.js — cubukSupurAdim() (satır 2458)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Olumde dusen yetenek esyalarini birkac saniye boyunca toplar (oyuncu oluyken de calisir)
function cubukSupurAdim(c, p, r, w)
{
    if (r.cubukSupur <= 0) return;

    r.cubukSupur--;

    if (r.cubukSupur % 5 === 0) cubukSupur(w, r.oluYer || konum(p), 10);
}
```
