# eldrixkorku.js — gosteriIslem() (satır 3469)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](gosteriIslem-2.md)

```javascript
// Gösteri sekmesine özel düğmeler. Dönüş: { mesaj, yeniden }
function gosteriIslem(c, p, cfg, d, last)
{
    var k = kuyrukOku(p);
    var r = { mesaj: null, yeniden: false };

    if (last === "g_k_oynat")
    {
        var hedefler = hedefleriBul(c, p, cfg.hedef);

        if (hedefler.length === 0) r.mesaj = S + "cHedef bulunamadı: " + hedefEtiketi(cfg.hedef);
        else if (k.length === 0) r.mesaj = S + "cKuyruk boş.";
        else
        {
            var sk = [];
            var sure = Math.round(listeCalistir(c, hedefler, k, sk));

            r.mesaj = ilkHata(sk) !== null ? ilkHata(sk) : S + "aKuyruk oynuyor" + S + "f → " + hedefler.length + " kişi, " + sure + " sn";
        }
    }
    else if (last === "g_sil")
    {
        if (k.length === 0) r.mesaj = S + "cSilinecek bir şey yok.";
        else
        {
            var si = sinirla(Math.round(say(d.ksec, 0)), 0, k.length - 1);

            k.splice(si, 1);
            kuyrukYaz(p, k);
            d.ksec = Math.max(0, si - 1);
            r.mesaj = S + "aSilindi" + S + "f (" + k.length + " eylem kaldı)";
            r.yeniden = true;
        }
    }
    else if (last === "g_temizle")
    {
        kuyrukYaz(p, []);
        d.ksec = 0;
        r.mesaj = S + "aKuyruk temizlendi.";
        r.yeniden = true;
    }
    else if (last === "g_kaydet" || last === "g_yukle")
    {
        var ad = kirp(d.kayit_ad);
        var st = sunucuState(c);
        var kayit = jsonOku(st, K_KAYIT, {});
```
