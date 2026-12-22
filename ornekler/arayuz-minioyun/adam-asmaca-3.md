# Örnek: Adam asmaca

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](adam-asmaca-2.md) · [sonraki](adam-asmaca-4.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    var s = { no: Math.floor(Math.random() * KELIME.length), harfler: "", yanlis: 0, bitti: false };
    var ui = mappet.createUI(c, "handler").background();

    ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5).rect(0, 0, W, H, 0xf0171b24);
    yer(ui.graphics().id("adam"), 10, 10, 84, 104);
    yer(ui.label(acik(s)).id("kelime").color(0xffffff).labelAnchor(0.5, 0.5), 100, 30, W - 110, 20);
    yer(ui.label("İpucu: " + KELIME[s.no][1]).color(0xaab2c4).labelAnchor(0.5, 0.5), 100, 56, W - 110, 14);
    yer(ui.label("").id("durum").labelAnchor(0.5, 0.5), 100, 76, W - 110, 14);
    yer(ui.button("Yeni kelime").id("yeni").background(0x2f6fde), 170, 96, 90, 18);

    for (var i = 0; i < HARF.length; i++)
    {
        yer(ui.button(HARF[i]).id("h_" + i).background(0x2b3344), 15 + (i % 10) * 30, 122 + Math.floor(i / 10) * 21, 28, 19);
    }

    p.openUI(ui);
    yaz(p, s);
    ciz(p.getUIContext(), s);
    p.getUIContext().sendToPlayer();
}

// Bulunan harfler açık, ötekiler alt çizgi: "Z O _ _ İ"
function acik(s)
{
    var k = KELIME[s.no][0], t = "";

    for (var i = 0; i < k.length; i++)
    {
        var h = k.charAt(i);

        t += (h === " " ? "  " : (s.harfler.indexOf(h) >= 0 ? h : "_")) + " ";
    }

    return t;
}
```
