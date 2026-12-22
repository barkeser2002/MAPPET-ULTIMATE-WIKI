# spatial_interference.js — girisEfekti() (satır 644)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function girisEfekti(c, p, best, ayar)
{
    var z = best.z;
    var L = Math.max(best.L, 3);

    try
    {
        p.sendTitleDurations(4, 28, 10);
        p.sendSubtitle(S + "7SPATIAL INTERFERENCE" + S + "8  •  " + S + "c" + kisalt(z.ad, 22));
        p.sendTitle(S + "b" + S + "l" + (z.giris !== "" ? z.giris : "PARAZİT ALGILANDI"));
    }
    catch (err) {}

    if (z.ses) sesParazit(c, p, L, true);
    if (z.kod) kodMesaji(c, p, L, true);
    if (z.titre && !muafMi(p)) titreme(c, p, L);
    if (z.bulanti) bulanti(p, 4 + L);
    if (z.parc) parcacikPatlat(p, L);
    if (z.ekran && ayar.ui && !muafMi(p)) ekranParazit(c, p, L, ayar.hafif, false);

    logla(p.getName() + " girdi: " + z.ad);
}
```
