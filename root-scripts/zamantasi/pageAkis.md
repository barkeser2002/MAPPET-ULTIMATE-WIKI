# zamantasi.js — pageAkis() (satır 1657)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function pageAkis(ui, g, st)
{
    g.text("YARIÇAP", 100, 36, K_GOLD);
    g.text("SÜRE (sn)", 218, 36, K_GOLD);

    var rad = ui.trackpad(st.rad).id("rad").limit(2, 12, true);

    pos(rad, 100, 46, 112, 16);
    rad.tooltip("Etki yarıçapı (güç seviyesi sınırlar)");

    var dur = ui.trackpad(st.dur).id("dur").limit(3, 20, true);

    pos(dur, 218, 46, 114, 16);
    dur.tooltip("Etki süresi (güç seviyesi sınırlar)");

    mkBtn(ui, "Zamanı Durdur", "f_freeze", 100, 72, 114, 22, 0x1f8a4a, "Çevredeki varlıkları ve havadaki mermileri dondurur");
    g.text("Çevreyi dondurur", 100, 97, K_DIM);

    mkBtn(ui, "Yavaşlatma Alanı", "f_slow", 218, 72, 114, 22, 0x2a7a6a, "Alanda mermiler ve düşmanlar yavaş akar");
    g.text("Zaman kabarcığı", 218, 97, K_DIM);

    var haste = ui.toggle("Hızlanma", st.haste).id("tg_haste");

    pos(haste, 100, 114, 114, 18);
    haste.tooltip("Hız, çabukluk ve ardıl görüntüler (enerji harcar)");
    g.text("Hız + ardıl görüntü", 100, 135, K_DIM);

    var aura = ui.toggle("Agamotto Aurası", st.aura).id("tg_aura");

    pos(aura, 218, 114, 114, 18);
    aura.tooltip("Ayaklarında dönen saat halkaları");
    g.text("Saat halkaları", 218, 135, K_DIM);

    mkBtn(ui, "Zamanı Çöz (tüm etkileri bitir)", "f_release", 100, 152, 232, 18, 0x4a5a1a, "Donmuş ve yavaşlatılmış her şeyi serbest bırakır");

    mkLabel(ui, jobsText(st.owner), "jobs", 100, 178, 232, 12, 0x8ab59a);

    mkBtn(ui, "ZAMANI DURDUR", "side_main", 10, 148, 80, 28, 0x1fa04e, "Zamanı Durdur (Enter)");
    mkBtn(ui, "Zamanı Çöz", "side_sec", 10, 180, 80, 20, 0x4a5a1a);
}
```
