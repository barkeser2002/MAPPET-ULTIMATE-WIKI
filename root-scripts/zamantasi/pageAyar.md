# zamantasi.js — pageAyar() (satır 1774)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function pageAyar(ui, g, st)
{
    g.text("ETKİLEŞİM", 100, 36, K_GOLD);
    g.text("GÜÇ SEVİYESİ", 100, 130, K_GOLD);
    g.text("DOST LİSTESİ", 100, 168, K_GOLD);

    var t1 = ui.toggle("Oyuncuları etkile", st.opts.players).id("tg_players");
    var t2 = ui.toggle("Mobları etkile", st.opts.mobs).id("tg_mobs");
    var t3 = ui.toggle("Enerji sistemi", st.opts.energy).id("tg_energy");
    var t4 = ui.toggle("Geçmiş kaydı (geri sarma için)", st.opts.record).id("tg_record");

    pos(t1, 100, 46, 232, 16);
    pos(t2, 100, 66, 232, 16);
    pos(t3, 100, 86, 232, 16);
    pos(t4, 100, 106, 232, 16);
    t3.tooltip("Kapalıyken güçler sınırsız kullanılır");
    t4.tooltip("Kapalıyken geri sarma çalışmaz");

    var pw = ui.trackpad(st.opts.power).id("power").limit(1, 3, true);

    pos(pw, 100, 140, 232, 16);
    pw.tooltip("Yarıçap, süre ve geri sarma sınırlarını artırır");

    var tb = ui.textbox().id("allyname").tooltip("Dost yapılacak oyuncunun adı...");

    pos(tb, 100, 178, 150, 16);
    tb.maxLength(32);

    mkBtn(ui, "Ekle / Çıkar", "ally", 254, 178, 78, 16, 0x1a4a2a, "Dostlar hiçbir zaman etkisinden etkilenmez");

    var names = Object.keys(st.allies);

    mkLabel(ui, names.length > 0 ? "Dostlar: " + names.join(", ") : "Dostlar: yok", "allies", 100, 198, 232, 10, 0x9acc9a);

    mkBtn(ui, "ACİL: Herkesi Çöz", "panic", 10, 148, 80, 28, 0x8a1a1a, "Tüm kilitleri ve donmuş varlıkları serbest bırakır");
    mkBtn(ui, "Blokları Geri Al", "blocks", 10, 180, 80, 20, 0x4a5a1a, "Geçici blok değişikliklerini hemen geri alır");
}
```
