# Örnek: Ses tahtası

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](ses-tahtasi-2.md) · [sonraki](ses-tahtasi-4.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5);

    g.rect(0, 0, W, H, 0xf0171b24);
    g.rect(0, 0, W, 2, 0xffa56bff);
    g.text("§lSES TAHTASI", 12, 9, 0xffffffff);

    yer(ui.textbox("", 24).id("ara").updateDelay(200), 12, 24, 176, 18).tooltip("Ara: note, explode...");
    yer(ui.stringList(suz(""), 0).id("liste").background(0xff10141c), 12, 46, 176, 140);
    yer(ui.label("Ses seviyesi").color(0xaab2c4), 198, 26, 90, 10);
    yer(ui.trackpad(1).id("seviye").limit(0.1, 4, false).increment(0.1), 198, 38, 90, 18);
    yer(ui.label("Perde (0.5 - 2)").color(0xaab2c4), 198, 62, 90, 10);
    yer(ui.trackpad(1).id("perde").limit(0.5, 2, false).increment(0.1), 198, 74, 90, 18);
    yer(ui.button("Çal").id("cal").background(0x2e7d32), 198, 102, 90, 22);
    yer(ui.button("Sustur").id("sustur").background(0x8e2c2c), 198, 128, 90, 18);
    yer(ui.button("Kodu yaz").id("kod").background(0x2f6fde), 198, 150, 90, 18);

    p.openUI(ui, true);
}
```
