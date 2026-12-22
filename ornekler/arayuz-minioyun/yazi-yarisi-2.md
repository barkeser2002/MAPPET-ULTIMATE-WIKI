# Örnek: Yazı yarışı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](yazi-yarisi.md) · [sonraki](yazi-yarisi-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var cumle = CUMLE[Math.floor(Math.random() * CUMLE.length)];
    var ui = mappet.createUI(c, "handler").background();
    var kutu = ui.column(6, 12);

    kutu.getCurrent().rxy(0.5, 0.5).wh(W, 118).anchor(0.5);
    kutu.label("§lYazı yarışı").h(12);
    kutu.label("§7" + cumle).id("cumle").h(14);
    kutu.textbox("", 120).id("metin").h(20).updateDelay(0);          // her harf hemen sunucuya gider
    kutu.label("İlk harfle süre başlar").id("durum").h(14).color(0xaab2c4);
    kutu.button("Yeni cümle").id("yeni").h(18).background(0x3a4252);
    p.openUI(ui);
    yaz(String(p.getName()), { cumle: cumle, bas: 0, hata: 0, onceki: 0, bitti: false });
}

// Baştan kaç harf doğru yazılmış
function dogruSayisi(cumle, metin)
{
    var n = 0;

    while (n < metin.length && metin.charAt(n) === cumle.charAt(n)) n++;

    return n;
}
```
