# Örnek: Labirent

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](labirent.md) · [sonraki](labirent-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var W = EN * KARE, H = BOY * KARE, sol = -Math.floor(W / 2), ust = -Math.floor(H / 2), ad = String(p.getName());
    var ui = mappet.createUI(c, "handler").background();

    ui.graphics().rxy(0.5, 0.5).wh(W + 12, H + 26).anchor(0.5).rect(0, 0, W + 12, H + 26, 0xf0171b24);
    ui.label("").id("bilgi").rx(0.5, sol).ry(0.5, ust - 8).wh(W - 70, 12);
    ui.button("Yeni").id("yeni").rx(0.5, sol + W - 60).ry(0.5, ust - 10).wh(60, 13).background(0x3a4252);
    ui.graphics().id("harita").rx(0.5, sol).ry(0.5, ust + 7).wh(W, H);

    for (var i = 0; i < TUS.length; i++) ui.getCurrent().keybind(TUS[i][0], "yon_" + i, "Yürü");

    p.openUI(ui);

    var s = { d: uret(), x: 1, y: 1, adim: 0, bas: Date.now(), bitti: false };

    yaz(ad, s);
    ciz(p.getUIContext(), s);
    p.getUIContext().sendToPlayer();
}
```
