# zamantasi.js — pageGeri() (satır 1698)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function pageGeri(ui, g, st)
{
    g.text("KAPSAM", 100, 36, K_GOLD);
    g.text("HEDEF", 100, 112, K_GOLD);
    g.text("SÜRE (sn)", 218, 36, K_GOLD);
    g.text("BÖLGE YARIÇAPI", 218, 68, K_GOLD);

    var scope = ui.stringList(SCOPES, st.scope).id("scope");

    pos(scope, 100, 46, 112, 62);
    scope.background(argb(110, 0, 0, 0));
    scope.tooltip("Kimin zamanı geri sarılacak");

    targetList(ui, st, 100, 122, 112, 62);

    mkLabel(ui, "Seçili: " + (st.sel ? st.sel.name : "baktığın hedef"), "seltxt", 100, 188, 112, 12, 0xc8ffc8);

    var rw = ui.trackpad(st.rw).id("rw").limit(1, 15, true);

    pos(rw, 218, 46, 114, 16);
    rw.tooltip("Kaç saniye geriye sarılacak (güç seviyesi sınırlar)");

    var snr = ui.trackpad(st.snr).id("snr").limit(2, 8, true);

    pos(snr, 218, 78, 114, 16);
    snr.tooltip("Bölge kaydı yarıçapı");

    mkBtn(ui, "Çıpa Kaydet", "r_anchor", 218, 102, 114, 18, 0x1f8a4a, "Konumunu ve canını kaydeder");
    mkBtn(ui, "Çıpaya Dön", "r_return", 218, 124, 114, 18, 0x1f8a4a, "Kayıtlı çıpaya döner, canını geri alır");
    mkBtn(ui, "Bölgeyi Kaydet", "r_snap", 218, 146, 114, 18, 0x2a7a6a, "Etrafındaki blokların anlık görüntüsünü alır");
    mkBtn(ui, "Bölgeyi Onar", "r_repair", 218, 168, 114, 18, 0x2a7a6a, "Kayıttan sonra bozulan blokları geri sarar");

    mkLabel(ui, "Kayıt: " + recordCount() + " varlık" + (st.opts.record ? "" : " (kayıt kapalı)"), "rinfo", 218, 190, 114, 12, 0x8ab59a);

    mkBtn(ui, "GERİ SAR", "side_main", 10, 148, 80, 28, 0x1fa04e, "Seçili kapsamı geri sarar (Enter / R)");
    mkBtn(ui, "Tam Sarma", "side_sec", 10, 180, 80, 20, 0x2a7a6a, "Varlıklar ve kayıtlı bölge birlikte geri sarılır");
}
```
