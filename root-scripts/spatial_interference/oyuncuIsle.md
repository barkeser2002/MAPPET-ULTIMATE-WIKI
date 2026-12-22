# spatial_interference.js — oyuncuIsle() (satır 729)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function oyuncuIsle(c, p, zonlar, simdiMs, ayar)
{
    var ad = String(p.getName());
    var regionVar = (String(mappet.get("si_reg_" + ad)) === "1");
    var best = enIyiBolge(p, zonlar, regionVar);
    var onceki = icerdeOku(ad);

    if (best === null)
    {
        if (onceki !== "")
        {
            mappet.set("si_in_" + ad, "");
            cikisEfekti(c, p, onceki);
        }

        return false;
    }

    var z = best.z;

    if (onceki !== z.id)
    {
        mappet.set("si_in_" + ad, z.id);
        zamanlayicilariSifirla(ad);
        girisEfekti(c, p, best, ayar);

        return true;
    }

    var L = best.L;
    var muaf = muafMi(p);

    if (z.ekran && ayar.ui && !muaf && vakit(ad, "ekran", simdiMs, aralikSn(L, z.sik, 16, 4))) ekranParazit(c, p, L, ayar.hafif, false);
    if (z.ses && vakit(ad, "ses", simdiMs, aralikSn(L, z.sik, 9, 1.6))) sesParazit(c, p, L, false);
    if (z.kod && vakit(ad, "kod", simdiMs, aralikSn(L, z.sik, 20, 5))) kodMesaji(c, p, L, false);
    if (z.titre && !muaf && L >= 1.5 && vakit(ad, "titre", simdiMs, aralikSn(L, z.sik, 24, 7))) titreme(c, p, L);
    if (z.parc && vakit(ad, "parc", simdiMs, aralikSn(L, z.sik, 1.2, 0.25))) parcacikPatlat(p, L);
    if (z.bulanti && L >= 2.5 && vakit(ad, "bul", simdiMs, aralikSn(L, z.sik, 45, 18))) bulanti(p, 5);

    return true;
}
```
