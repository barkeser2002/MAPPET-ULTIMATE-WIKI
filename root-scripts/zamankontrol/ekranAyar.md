# zamankontrol.js — ekranAyar() (satır 1776)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ekranAyar-2.md)

```javascript
function ekranAyar(B)
{
    var p = B.p;
    var g = geriAyarlari(p);
    var o = ileriAyarlari(p);
    var yar = yaricapOku(p);
    var kendim = kendimiEtkile(p);
    var kapat = ayarSayi(p, "zs_kapat", 1) === 1;
    var sure = DURDUR_SURELERI[Math.min(ayarSayi(p, "zs_sure", 0), DURDUR_SURELERI.length - 1)];

    // --- etki alanı ---
    etiket(B, "Etki yarıçapı: §f" + yar + " blok §7(zaman etkileri bu alandaki kişilere uygulanır)", 10, 35, 440, C_SOLUK);

    var tp = B.ui.trackpad(yar).id("t_yaricap").limit(5, 150, true);

    yer(tp, 10, 50, 340, 16);
    dugme(B, "Uygula", "a_yaricap", 358, 50, 92, 16, 0x1f6f8c);

    // --- anahtarlar ---
    anahtar(B, "Kendimi etkile: " + acKapat(kendim, "EVET", "HAYIR"), "a_t_kendim", kendim, 0, 0, "Hayırsa sen durmaz / yavaşlamaz / sarılmazsın");
    anahtar(B, "Durdurma süresi: " + sure[0], "a_t_sure", false, 0, 1, "Tıkla: süre değişir. Süreli durdurma kendiliğinden açılır");
    anahtar(B, "Geri sarma hızı: " + GERI_HIZLAR[g.hizIdx] + "x", "a_t_gerihiz", false, 0, 2, "Tıkla: hız değişir");
    anahtar(B, "Hedef: " + (g.hedef === 0 ? "Herkes" : "Sadece ben"), "a_t_hedef", false, 0, 3, "Geri sar ve ileri at kimi etkilesin");
```
