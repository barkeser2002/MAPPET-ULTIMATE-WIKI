# spectator-auto20s.js — openUI() (satır 54)

[← spectator-auto20s.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](openUI-2.md)

```javascript
function openUI(c, p) {
    var dur = getSavedDur(p);

    var ui = mappet.createUI(c, "uiHandler").background();

    // Baslik
    ui.label("§8§l◆ §f§lKAYBOL §8§l◆")
        .rx(0.5).y(18).w(260).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xffffff);

    ui.label("§7Spectator modunda kalmak istedigin sure:")
        .rx(0.5).y(36).w(240).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0x888888);

    // Sure gostergesi
    ui.label(durLabel(dur)).id("dur_label")
        .rx(0.5).y(58).w(260).anchorX(0.5)
        .labelAnchor(0.5, 0.5).color(0xffffff);

    // Ayar butonlari — 4 adet, ortalanmis
    // bw=46 gap=5 => toplam=46*4+5*3=199 => sol offset = -99.5
    var bw = 46; var bh = 22; var gap = 5;
    var left = -99;

    ui.button("§c§l-10").id("m10")
        .rx(0.5, left).y(82).wh(bw, bh).anchorX(0)
        .background(0x1a0000)
        .tooltip("§c-10 saniye");

    ui.button("§e§l-1").id("m1")
        .rx(0.5, left + (bw + gap)).y(82).wh(bw, bh).anchorX(0)
        .background(0x1a1a00)
        .tooltip("§e-1 saniye");

    ui.button("§a§l+1").id("p1")
        .rx(0.5, left + (bw + gap) * 2).y(82).wh(bw, bh).anchorX(0)
        .background(0x001a00)
        .tooltip("§a+1 saniye");

    ui.button("§2§l+10").id("p10")
        .rx(0.5, left + (bw + gap) * 3).y(82).wh(bw, bh).anchorX(0)
        .background(0x001500)
        .tooltip("§2+10 saniye");

    // Basla butonu
    ui.button("§0§l✦ §f§lKAYBOL §0§l✦").id("start")
        .rx(0.5).y(118).wh(200, 28).anchorX(0.5)
        .background(0x080808)
        .tooltip("§7Spectator moduna gec!");

    // Kapat
```
