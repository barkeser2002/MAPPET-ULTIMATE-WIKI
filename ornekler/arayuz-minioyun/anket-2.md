# Örnek: Canlı anket

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](anket.md) · [sonraki](anket-3.md)

## Kod (devam)

```javascript
function oylar(c)
{
    var st = c.getServer().getStates(), s = [];

    for (var i = 0; i < ANKET.secenek.length; i++) s.push(st.getNumber("anket." + ANKET.no + "." + i));

    return s;
}

// 0: oy vermedi, 1 ve üstü: seçtiği satır + 1
function oyu(p) { return p.getStates().getNumber("anket." + ANKET.no); }

function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5);
    var verdi = oyu(p) > 0;

    g.rect(0, 0, W, H, 0xf0171b24);
    g.rect(0, 0, W, 2, RENK[0]);
    g.text("§l" + ANKET.soru, W / 2, 12, 0xffffffff, 0.5, 0);

    // Kimlik ankete özel: başka menüyle karışmaz
    sonucCiz(ui.graphics().id("anket_sonuc").rxy(0.5, 0.5).wh(W, H).anchor(0.5), oylar(c), oyu(p));

    for (var i = 0; i < ANKET.secenek.length; i++)
    {
        var b = ui.button("Oy ver").id("oy_" + i);

        b.rx(0.5, W / 2 - 56).ry(0.5, -H / 2 + 34 + i * SATIR).wh(46, 18);
        b.background(0x2f3b52).visible(!verdi);
    }

    p.openUI(ui);
}
```
