# uzaytasi.js — ekranYet() (satır 1815)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ekranYet-2.md)

```javascript
// =====================================================================
//   EKRAN: YETENEKLER (ayarlar)
// =====================================================================
function ekranYet(B)
{
    var p = B.p;

    function trackpad(id, deger, mn, mx, x, y, w)
    {
        var tp = B.ui.trackpad(deger).id(id).limit(mn, mx, true);

        yer(tp, x, y, w, 14);
    }

    kart(B, CX, 36, 114, 112, "IŞINLANMA", C_MAVI);
    etiket(B, "Menzil (blok)", CX + 10, 52, 100, C_SOLUK);
    trackpad("t_blink", Math.max(5, Math.min(120, ayarSayi(p, "uz_blink_menzil", 40))), 5, 120, CX + 8, 64, 98);
    yazi(B, "§8Baktığın noktaya atlar. Duvarın önünde durur, yere gömülmez.", CX + 10, 84, 100, 56);

    kart(B, CX + 122, 36, 114, 112, "ÇEKİM KUYUSU", C_MOR);
    etiket(B, "Yarıçap", CX + 132, 50, 100, C_SOLUK);
    trackpad("t_kuyu_r", Math.max(3, Math.min(15, ayarSayi(p, "uz_kuyu_r", 7))), 3, 15, CX + 130, 61, 98);
    etiket(B, "Süre (sn)", CX + 132, 78, 100, C_SOLUK);
    trackpad("t_kuyu_sn", Math.max(3, Math.min(30, ayarSayi(p, "uz_kuyu_sn", 8))), 3, 30, CX + 130, 89, 98);
    etiket(B, "Çekim gücü", CX + 132, 106, 100, C_SOLUK);
    trackpad("t_kuyu_g", Math.max(1, Math.min(10, ayarSayi(p, "uz_kuyu_guc", 5))), 1, 10, CX + 130, 117, 98);

    var mod = ayarSayi(p, "uz_kafes_mod", 0);
```
