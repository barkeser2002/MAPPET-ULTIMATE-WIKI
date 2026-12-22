# NPCPolat.js — morphEkraniAc() (satır 2635)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](morphEkraniAc.md)

```javascript
    // Yedek yol: seçici açılmazsa morph adını elle yaz
    var ad = ui.textbox("", 80).id("morphad");
    ad.rxy(0.5, 0.5).ry(0.5, 8).wh(240, 20).anchor(0.5, 0.5);
    ad.tooltip("İsteğe bağlı: morph adını yaz (örn. minecraft:rabbit, blockbuster.alex). Doluysa kutudaki yerine bu kullanılır.", 0);

    // Yeşil / kırmızı durum satırı
    var durum = ui.label("").id("durum");
    durum.rxy(0.5, 0.5).ry(0.5, 32).wh(260, 16).anchor(0.5, 0.5).labelAnchor(0.5, 0.5);

    var kaydet = ui.button("Kaydet").id("kaydet");
    kaydet.rxy(0.5, 0.5).ry(0.5, 56).wh(240, 20).anchor(0.5, 0.5);

    var sifirla = ui.button("Morphu Sıfırla (Normal NPC)").id("sifirla");
    sifirla.rxy(0.5, 0.5).ry(0.5, 80).wh(240, 20).anchor(0.5, 0.5);

    var geri = ui.button("Geri").id("geri");
    geri.rxy(0.5, 0.5).ry(0.5, 104).wh(240, 20).anchor(0.5, 0.5);

    player.openUI(ui, true);
}
```
