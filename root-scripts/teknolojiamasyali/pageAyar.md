# teknolojiamasyali.js — pageAyar() (satır 1549)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function pageAyar(ui, g, st)
{
    g.text("ETKİLEŞİM", 100, 36, K_CYAN);
    g.text("HACK GÜCÜ", 100, 112, K_CYAN);
    g.text("DOST LİSTESİ", 100, 150, K_CYAN);

    var t1 = ui.toggle("Oyuncuları etkile", st.opts.players).id("tg_players");
    var t2 = ui.toggle("Mobları etkile", st.opts.mobs).id("tg_mobs");
    var t3 = ui.toggle("Sistem gücü (enerji)", st.opts.energy).id("tg_energy");

    pos(t1, 100, 46, 232, 16);
    pos(t2, 100, 66, 232, 16);
    pos(t3, 100, 86, 232, 16);
    t3.tooltip("Kapalıyken güçler sınırsız kullanılır");

    var sk = ui.trackpad(st.opts.skill).id("skill").limit(1, 3, true);

    pos(sk, 100, 122, 232, 16);
    sk.tooltip("Yüksek seviye erişimi daha hızlı kırar");

    var tb = ui.textbox().id("allyname").tooltip("Dost yapılacak oyuncunun adı...");

    pos(tb, 100, 160, 150, 16);
    tb.maxLength(32);

    mkBtn(ui, "Ekle / Çıkar", "ally", 254, 160, 78, 16, 0x1a4a5a, "Dostlar hiçbir güçten etkilenmez");

    var names = Object.keys(st.allies);

    mkLabel(ui, names.length > 0 ? "Dostlar: " + names.join(", ") : "Dostlar: yok", "allies", 100, 182, 232, 10, 0x90c8d8);

    mkBtn(ui, "ACİL: Hepsini Sıfırla", "panic", 100, 196, 232, 14, 0x8a1a2a, "Tüm sistemleri kapatır, robotları serbest bırakır");

}
```
