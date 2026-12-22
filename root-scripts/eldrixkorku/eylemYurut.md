# eldrixkorku.js — eylemYurut() (satır 1750)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function eylemYurut(c, hedefAd, ey)
{
    var h = oyuncuBul(c, hedefAd);

    if (h === null) return S + "cHedef çevrimdışı: " + hedefAd;

    etkiliKaydet(c, String(h.getName()));

    var t = ey.t, p = ey.p;

    if (t === "golge") return yap_golge(c, h, p);
    if (t === "ses") return yap_ses(c, h, p);
    if (t === "blok") return yap_blok(c, h, p);
    if (t === "mesaj") return yap_mesaj(c, h, p);
    if (t === "ekran") return yap_ekran(c, h, p);
    if (t === "etki") return yap_etki(c, h, p);
    if (t === "parcacik") return yap_parcacik(c, h, p);

    return S + "cBilinmeyen eylem: " + t;
}
```
