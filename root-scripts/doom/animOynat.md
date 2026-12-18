# doom.js — animOynat() (satır 2074)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tek seferlik animasyonu baslatir (ayni anda bir tane; yenisi eskisini keser)
function animOynat(p, r, ad)
{
    if (!CFG.morphAnim || !ANIM[ad]) return;

    r.anim = { ad: ad, t0: r.t, i: 0 };
}
```
