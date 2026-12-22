# zamankontrol.js — zsGeriHizli() (satır 2241)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function zsGeriHizli(c)
{
    try
    {
        var p = yetkiliOyuncu(c);

        if (!p) return;
        if (!kayitAktifMi()) { bildir(p, "Zamangaç kapalı. Önce panelden başlat."); return; }

        var g = geriAyarlari(p);
        var miktar = sayiOku(ayarMetin(p, "zsd_f_miktar"), 10);
        var n = geriSarBaslat(c, p, { mod: g.mod, miktar: miktar, hiz: GERI_HIZLAR[g.hizIdx], hp: g.hp, efekt: g.efekt, hedef: g.hedef });

        bildir(p, n > 0 ? "Geri sarıldı: " + n + " kişi" : "Geri sarılacak kayıt yok.");
    }
    catch (err) { hataGoster(c, "zsGeriHizli", err); }
}
```
