# Örnek: Dört taş

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](dort-tas.md) · [sonraki](dort-tas-3.md)

## Kod (devam)

```javascript
function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }

function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    var s = { t: [], bitti: false, dusunuyor: false, son: -1, jeton: String(Math.random()) }, i;

    for (i = 0; i < EN * BOY; i++) s.t.push(0);          // 0 boş, 1 oyuncu, 2 rakip

    var ui = mappet.createUI(c, "handler").background().paused(false);      // tek oyunculuda sayaçlar durmasın

    ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5).rect(0, 0, W, H, 0xf0171b24);
    yer(ui.label("Sıra sende").id("bilgi").labelAnchor(0.5, 0.5), 8, 6, W - 16, 12);

    for (i = 0; i < EN; i++) yer(ui.button("v").id("s_" + i).background(0x2f6fde), 8 + i * KARE, 22, KARE - 2, 14);

    yer(ui.graphics().id("tahta"), 8, 38, EN * KARE, BOY * KARE);
    yer(ui.button("Yeni oyun").id("yeni").background(0x3a4252), 8, H - 22, W - 16, 15);
    p.openUI(ui);
    yaz(String(p.getName()), s);
    ciz(p.getUIContext(), s);
    p.getUIContext().sendToPlayer();
}

function ciz(ctx, s)
{
    var g = ctx.get("tahta");

    g.removeAll();
    g.rect(0, 0, EN * KARE - 2, BOY * KARE, 0xff1f3f86);

    for (var i = 0; i < EN * BOY; i++)
    {
        var x = (i % EN) * KARE, y = Math.floor(i / EN) * KARE;
        var renk = [0xff11151c, 0xfff0b23c, 0xffe5564f][s.t[i]];

        g.rect(x + 4, y + 3, 16, 20, renk);              // iki dikdörtgen üst üste: yuvarlak görünür
        g.rect(x + 2, y + 5, 20, 16, renk);

        if (i === s.son) g.rect(x + 9, y + 10, 6, 6, 0xffffffff);
    }
}
```
