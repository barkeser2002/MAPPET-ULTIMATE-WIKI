# codemanemote.js — main() (satır 28)

[← codemanemote.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var p = c.getSubject();
    if (!p || !p.isPlayer()) return;

    var ui = mappet.createUI(c, "handler").background();
    try { ui.transition("zoom", 160); } catch (eT) {}

    var g = konum(ui.graphics().id("em_bg"), 0, 0, W, H);
    g.shadow(0, 0, W, H, 0x88000000, 0x00000000, 10);
    g.gradient(0, 0, W, H, 0xdd1a1a2e, 0xdd16213e);
    var kenar = 0xffe94560;
    g.rect(0, 0, W, 2, kenar);
    g.rect(0, H - 2, W, 2, kenar);
    g.rect(0, 0, 2, H, kenar);
    g.rect(W - 2, 0, 2, H, kenar);
    g.text("§lEmote Menü", R(W / 2), 9, 0xffffffff, 0.5, 0);
    g.rect(R(W / 2 - 35), 22, 70, 1, kenar);

    var bx = (W - BTN_W) / 2;
    for (var i = 0; i < EMOTELAR.length; i++) {
        var e = EMOTELAR[i], aktif = !!e.olay;
        var b = konum(ui.button(e.ad).id("em_" + i), bx, UST + i * (BTN_H + ARA), BTN_W, BTN_H);
        b.background(aktif ? 0x0f3460 : 0x15172a);
        b.color(aktif ? 0xffffff : 0x6b6f8a);
        if (aktif) b.hover("pulse").click("pulse");
    }
    konum(ui.icon("close").id("em_kapat"), W - 18, 4, 14, 14);

    p.openUI(ui);
}
```
