# trol.js — panelAc() (satır 384)

[← trol.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](panelAc.md)

```javascript
        kutu.id("ozel_metin");
        kutu.maxLength(100);
        kutu.updateDelay(100);
        kutu.rx(0.5, SOL + 14).ry(0.5, UST + 160).wh(332, 20);

        var bt = ui.button("Title Gönder");

        bt.id("ozel_title");
        bt.background(sekme.renk);
        bt.rx(0.5, SOL + 14).ry(0.5, UST + 186).wh(160, 22);

        var bc = ui.button("Sohbete Gönder");

        bc.id("ozel_chat");
        bc.background(sekme.renk);
        bc.rx(0.5, SOL + 186).ry(0.5, UST + 186).wh(160, 22);
    }

    // Durum yazısı
    var durum = ui.label("");

    durum.id("durum");
    durum.rx(0.5, SOL + 14).ry(0.5, UST + 232).wh(332, 14);
    durum.labelAnchor(0.5, 0.5);

    // Alt çubuk
    var temizle = ui.button("Efektleri Temizle");

    temizle.id("temizle");
    temizle.background(0x2E8B57);
    temizle.rx(0.5, SOL + 14).ry(0.5, UST + 262).wh(112, 24);

    var degis = ui.button("Hedefi Değiştir");

    degis.id("hedef_degis");
    degis.background(0x2E5E8B);
    degis.rx(0.5, SOL + 134).ry(0.5, UST + 262).wh(112, 24);

    var kapat = ui.button("Kapat");

    kapat.id("kapat");
    kapat.background(0x8B1A1A);
    kapat.rx(0.5, SOL + 254).ry(0.5, UST + 262).wh(92, 24);

    p.openUI(ui, true);
}
```
