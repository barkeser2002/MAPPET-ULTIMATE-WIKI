# NPCPolat.js — duzenleEkraniAc() (satır 2187)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](duzenleEkraniAc.md)

```javascript
    // Yeşil ışık / durum satırı (başta boş)
    var durum = ui.label("").id("durum");
    durum.rxy(0.5, 0.5).ry(0.5, 18).wh(220, 16).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);

    var gl = ui.label("Görünüm Özelleştir");
    gl.rxy(0.5, 0.5).ry(0.5, 46).wh(220, 20).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);
    gl.color(0xffffff).background(0x88000000);

    var sk = ui.textbox(skin, 256).id("skin");
    sk.rxy(0.5, 0.5).ry(0.5, 72).wh(220, 20).anchor(0.5, 0.5);
    sk.tooltip("Skin linki (https://...png) veya texture yolu", 0);

    var su = ui.button("Skini Uygula").id("skinuygula");
    su.rxy(0.5, 0.5).ry(0.5, 96).wh(220, 20).anchor(0.5, 0.5);

    // v7: artık hesap skini değil, aktif morph'un skinini kopyalar
    var ks = ui.button("Kendi Morphumu Kopyala").id("kendiskin");
    ks.rxy(0.5, 0.5).ry(0.5, 120).wh(220, 20).anchor(0.5, 0.5);
    ks.tooltip("Su an uzerinde olan Blockbuster morph'unun TAMAMINI (model + skin) bota uygular. Morph yoksa hesap skinine doner.", 0);

    // v8: botların eline eşya ver
    var ev = ui.button("Bota Eşya ve Zırh Ver").id("esyaver");
    ev.rxy(0.5, 0.5).ry(0.5, 144).wh(220, 20).anchor(0.5, 0.5);
    ev.tooltip("Envanterinden eşya (örn. kılıç) ve zırh seç; botlar hazır doğar.", 0);

    // v15: Blockbuster morph seç (örn. tavşan) -> botlar o morph olarak doğar
    var mb = ui.button("Morph Ekle").id("morphekle");
    mb.rxy(0.5, 0.5).ry(0.5, 168).wh(220, 20).anchor(0.5, 0.5);
    mb.tooltip("Blockbuster morph seçicisini açar; seçtiğin morph botlara uygulanır.", 0);

    var geri = ui.button("Geri").id("geri");
    geri.rxy(0.5, 0.5).ry(0.5, 196).wh(220, 20).anchor(0.5, 0.5);

    player.openUI(ui, true);
}
```
