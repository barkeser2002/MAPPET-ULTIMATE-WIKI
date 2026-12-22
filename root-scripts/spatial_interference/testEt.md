# spatial_interference.js — testEt() (satır 1607)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// Efektleri kendi üzerinde dener
function testEt(c, p, zid)
{
    var veri = veriOku(c);
    var z = bolgeBul(veri, zid);

    if (z === null) return;

    var L = sinirla(z.sid, 1, 5);

    if (z.ses) sesParazit(c, p, L, true);
    if (z.kod) kodMesaji(c, p, L, true);
    if (z.titre) titreme(c, p, L);
    if (z.parc) parcacikPatlat(p, L);
    if (z.bulanti) bulanti(p, 3);
    if (z.ekran) ekranParazit(c, p, L, veri.ayar.hafif, true);
}
```
