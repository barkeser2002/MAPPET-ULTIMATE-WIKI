# eldrixkorku.js — skinIslem() (satır 3544)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](skinIslem-2.md)

```javascript
// Skin sekmesine özel düğmeler. Dönüş: { mesaj, yeniden }
function skinIslem(c, p, cfg, d, last)
{
    var r = { mesaj: null, yeniden: true };
    var st = sunucuState(c);

    if (last === "l_skin")
    {
        var kut = skinKutuphanesi(c);
        var secili = String(d.skinsec);

        if (kut[secili] !== undefined)
        {
            d.skin_ad = secili;
            d.skin_deger = kut[secili];
        }
    }
    else if (last === "s_sil")
    {
        var kayit = jsonOku(st, K_SKIN, {});
        var ad = String(d.skinsec);

        if (kayit[ad] !== undefined)
        {
            delete kayit[ad];
            jsonYaz(st, K_SKIN, kayit);
            d.skin_ad = "";
            d.skin_deger = "";
            r.mesaj = S + "aSkin silindi: " + S + "f" + ad;
        }
        else if (skinKutuphanesi(c)[ad] !== undefined) r.mesaj = S + "cHazır ayarlar scriptten silinir (SKIN_ONAYARLARI).";
        else r.mesaj = S + "cSilinecek bir skin seçili değil.";
    }
    else if (last === "s_ben")
    {
        var sb = oyuncuSkin(p);

        if (sb === "") r.mesaj = S + "cSkin alınamadı.";
        else
        {
            d.skin_deger = sb;

            if (kirp(d.skin_ad) === "") d.skin_ad = String(p.getName());

            r.mesaj = S + "aSkin alındı. " + S + "fİstersen adı düzenleyip kaydet.";
        }
    }
    else if (last === "s_hedef")
    {
        var hedefler = hedefleriBul(c, p, cfg.hedef);
        var o = hedefler.length > 0 ? oyuncuBul(c, hedefler[0]) : null;

        if (o === null) r.mesaj = S + "cHedef bulunamadı: " + hedefEtiketi(cfg.hedef);
        else
        {
            var sh = oyuncuSkin(o);
```
