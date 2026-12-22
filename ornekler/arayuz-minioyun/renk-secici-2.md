# Örnek: Renk seçici

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](renk-secici.md) · [sonraki](renk-secici-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5);
    var etiket = ["Kırmızı", "Yeşil", "Mavi", "Opaklık"], ilk = [79, 140, 255, 255], i;

    g.rect(0, 0, W, H, 0xf0171b24);
    g.text("§lRENK SEÇİCİ", 12, 10, 0xffffffff);

    for (i = 0; i < 4; i++)
    {
        yer(ui.label(etiket[i]).color(0xaab2c4).labelAnchor(0, 0.5), 12, 28 + i * 20, 56, 16);
        yer(ui.trackpad(ilk[i]).id(KANAL[i]).limit(0, 255, true).updateDelay(60), 70, 28 + i * 20, 76, 16);
    }

    yer(ui.graphics().id("onizleme"), 156, 28, 82, 76);
    yer(ui.label("").id("kod").labelAnchor(0.5, 0.5).color(0xffffff), 12, 110, W - 24, 14);

    for (i = 0; i < HAZIR.length; i++) yer(ui.button("").id("h_" + i), 12 + i * 19, 128, 17, 14).background(HAZIR[i]);

    yer(ui.button("Kodu sohbete yaz").id("yaz").background(0x2f6fde), 12, 150, 140, 18);
    yer(ui.button("Kapat").id("kapat").background(0x3a4252), 158, 150, 80, 18);

    p.openUI(ui, true);
    goster(p.getUIContext(), ilk);           // menü açıldıktan sonra da aynı fonksiyon çizer
    p.getUIContext().sendToPlayer();
}
```
