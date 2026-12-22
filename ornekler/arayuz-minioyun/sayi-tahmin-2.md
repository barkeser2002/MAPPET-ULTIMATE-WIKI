# Örnek: Sayı tahmin

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](sayi-tahmin.md) · [sonraki](sayi-tahmin-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    yaz(p, { sayi: 1 + Math.floor(Math.random() * UST), alt: 1, ust: UST, hak: HAK, bitti: false });

    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(5, 10);

    kutu.getCurrent().rxy(0.5, 0.5).wh(W + 20, 122).anchor(0.5);
    kutu.label("§lSayı tahmin").h(14);
    kutu.label("1-" + UST + " arası bir sayı tuttum. " + HAK + " hakkın var.").id("ipucu").h(14);
    kutu.graphics().id("cubuk").h(14);

    var satir = kutu.row(5);

    satir.getCurrent().h(20);
    satir.textbox("", 5).id("tahmin").h(20);
    satir.button("Dene").id("dene").wh(70, 20).background(0x2f6fde);
    kutu.button("Yeni oyun").id("yeni").h(20).background(0x3a4252);

    p.openUI(ui);

    var ctx = p.getUIContext();

    cubukCiz(ctx.get("cubuk"), 1, UST);
    ctx.sendToPlayer();
}

// Sayının olabileceği aralığı yeşil gösterir
function cubukCiz(g, alt, ust)
{
    var x = Math.floor((alt - 1) * W / UST), son = Math.ceil(ust * W / UST);

    g.removeAll();
    g.rect(0, 0, W, 14, 0xff20242d);
    g.rect(x, 0, Math.max(2, son - x), 14, 0xff2f8f5b);
    g.text(alt + " - " + ust, 4, 3, 0xffffffff);
}
```
