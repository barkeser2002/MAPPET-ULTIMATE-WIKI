# eldrixkorku.js — gosteriKur() (satır 3149)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Gösteri sekmesi: hazır gösteri + zaman çizelgesi (kuyruk) ve kayıtlar
function gosteriKur(ui, c, p, cfg, d)
{
    var sp = SPEC.gosteri;
    var al = alanBul(sp);
    var ax = al.ax, aw = al.aw;
    var kuyruk = kuyrukOku(p);
    var satirlar = kuyrukSatirlari(kuyruk);
    var sec = sinirla(Math.round(say(d.ksec, 0)), 0, satirlar.length - 1);

    // sol: hazır gösteri açıklaması ve oynat düğmesi
    var ac = ui.text(aciklama("gosteri", d)).id("acik");

    yer(ac, CX, 152, sp.lw, 36);
    ac.color(0xA9A0C8, false);
    dugme(ui, "g_oynat", "Gösteriyi Oynat", CX, 192, sp.lw, 18, 0xFF1F8F5F);

    // sağ: kuyruk
    etiket(ui, null, "ZAMAN ÇİZELGESİ (" + kuyruk.length + ")", ax, 54, aw, 10, 0xB9A7E8);

    var kl = ui.stringList(satirlar, sec).id("l_kuyruk");

    kl.background(0x88000000);
    yer(kl, ax, 66, aw, 82);

    dugme(ui, "g_k_oynat", "Oynat", ax, 152, 50, 17, 0xFF1F8F5F);
    dugme(ui, "g_sil", "Sil", ax + 52, 152, 50, 17, 0xFF8A3A2A);
    dugme(ui, "g_temizle", "Temizle", ax + 104, 152, 50, 17, 0xFF4A3A5A);

    etiket(ui, null, "Kayıt adı", ax, 172, aw, 9, 0xA9A0C8);

    var tb = ui.textbox(String(d.kayit_ad || ""), 24).id("y_kayit_ad");

    tb.updateDelay(100);
    yer(tb, ax, 182, 62, CH);
    dugme(ui, "g_kaydet", "Kaydet", ax + 64, 182, 44, CH, 0xFF2A5DB0);
    dugme(ui, "g_yukle", "Yükle", ax + 110, 182, 44, CH, 0xFF2A5DB0);

    var kayit = jsonOku(sunucuState(c), K_KAYIT, {});
    var adlari = [];

    for (var kk in kayit) adlari.push(kk);

    etiket(ui, null, uiMetin(kisalt("Kayıtlı: " + (adlari.length > 0 ? adlari.join(", ") : "-"), 30)), ax, 202, aw, 10, 0x8F86B0);
}
```
