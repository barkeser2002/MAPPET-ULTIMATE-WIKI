# HologramByPolat.js — ayarEkraniAc() (satır 200)

[← HologramByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ayarEkraniAc-2.md)

```javascript
// ---------------------------------------------------
//  AYAR EKRANI
// ---------------------------------------------------
function ayarEkraniAc(c, oyuncu)
{
    var a = ayarOku(oyuncu);
    var ui = mappet.createUI(c, "ayarHandler").background();

    var baslik = ui.label("Hologram Ayarları");
    baslik.rxy(0.5, 0.5).ry(0.5, -112).wh(240, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    baslik.color(0xffffff).background(0x88000000);

    // 1. satır: Süre | Menzil
    ekleAlan(ui, "Süre (saniye)", "sure", String(a.sure), -58, -90, "Hologram kaç saniye kalsın: " + MIN_SURE + " - " + MAX_SURE);
    ekleAlan(ui, "Menzil (blok)", "menzil", String(a.menzil), 58, -90, "Kaç blok uzaktakiler görsün: " + MIN_MENZIL + " - " + MAX_MENZIL);

    // 2. satır: Yükseklik | İleri
    ekleAlan(ui, "Yükseklik", "y", String(a.y), -58, -50, "Başının ne kadar üstünde: " + MIN_Y + " - " + MAX_Y + " blok");
    ekleAlan(ui, "İleri mesafe", "ileri", String(a.ileri), 58, -50, "Baktığın yönde kaç blok önde (negatif = arkada): " + MIN_ILERI + " - " + MAX_ILERI);

    // Seçenekler
    var t1 = ui.toggle("Sadece ben göreyim", a.sadeceBen).id("sadece");
    t1.rxy(0.5, 0.5).ry(0.5, -12).wh(240, 18).anchor(0.5, 0.5);

    var t2 = ui.toggle("Morph yerine hesap skinimi kullan", a.kendiSkin).id("skin");
    t2.rxy(0.5, 0.5).ry(0.5, 10).wh(240, 18).anchor(0.5, 0.5);

    var t3 = ui.toggle("Kafa yönünü kullan (kapalı: gövde yönü)", a.kafa).id("kafa");
    t3.rxy(0.5, 0.5).ry(0.5, 32).wh(240, 18).anchor(0.5, 0.5);

    var t4 = ui.toggle("Hologramken GM3 ol (sonra eski moda dön)", a.gm3).id("gm3");
    t4.rxy(0.5, 0.5).ry(0.5, 54).wh(240, 18).anchor(0.5, 0.5);
```
