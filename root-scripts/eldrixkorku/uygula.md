# eldrixkorku.js — uygula() (satır 3429)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// UYGULA düğmesi
function uygula(c, p, cfg)
{
    var hedefler = hedefleriBul(c, p, cfg.hedef);

    if (hedefler.length === 0) return S + "cHedef bulunamadı: " + hedefEtiketi(cfg.hedef);

    var i;
    var sonuclar = [];

    if (cfg.sekme === "gosteri")
    {
        var sh = showBul(cfg.d.gosteri.show);
        var opt = { skin: kirp(cfg.d.skin.show_skin), dost: kirp(cfg.d.skin.show_dost) };
        var toplam = 0;

        for (i = 0; i < hedefler.length; i++) toplam = Math.max(toplam, listeCalistir(c, [hedefler[i]], sh.yap(c, hedefler[i], opt), sonuclar));

        var ilk = ilkHata(sonuclar);

        if (ilk !== null) return ilk;

        return S + "a" + sh.ad + S + "f oynuyor → " + hedefler.length + " kişi, " + Math.round(toplam) + " sn";
    }

    if (cfg.sekme === "skin") return S + "eBu sekmeden uygulanmaz: skinleri Gölge sekmesinde ve gösterilerde kullan.";

    var ey = eylemOlustur(cfg, cfg.sekme);
    var gec = listeCalistir(c, hedefler, [ey], sonuclar);
    var hata = ilkHata(sonuclar);

    if (hata !== null) return hata;

    var ek = "";

    if (sonuclar.length > 0 && sonuclar[0].indexOf("(bu morphta skin yok)") >= 0) ek = S + "e  (bu morphta skin yok)";

    return S + "aUygulandı" + S + "f: " + kisalt(ozetle(ey), 24) + " → " + (hedefler.length > 1 ? hedefler.length + " kişi" : hedefler[0]) + (gec > 0 ? " (" + Math.round(gec) + " sn sonra)" : "") + ek;
}
```
