# Örnek: Kaydırma bulmacası

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](kaydirma-bulmacasi.md) · [sonraki](kaydirma-bulmacasi-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName()), s = oku(ad);

    if (!s || s.bitti || s.t.length !== N * N) s = yeniTahta();      // yarım kalan oyun sürer

    s.bas = Date.now();                      // süre, menü açıkken işler

    var ui = mappet.createUI(c, "handler").background(), i;

    ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5).rect(0, 0, W, H, 0xf0171b24);
    ui.label("").id("bilgi").rx(0.5, -W / 2 + 8).ry(0.5, -H / 2 + 8).wh(W - 16, 12).labelAnchor(0.5, 0.5);

    for (i = 0; i < N * N; i++)
    {
        ui.button("").id("t_" + i).rx(0.5, -W / 2 + 8 + (i % N) * KARE).ry(0.5, -H / 2 + 24 + Math.floor(i / N) * KARE).wh(KARE - 2, KARE - 2);
    }

    ui.button("Karıştır").id("yeni").rx(0.5, -W / 2 + 8).ry(0.5, H / 2 - 20).wh(W - 16, 14).background(0x3a4252);
    ui.getCurrent().keybind(200, "yukari", "Yukarı").keybind(208, "asagi", "Aşağı").keybind(203, "sol", "Sol").keybind(205, "sag", "Sağ");
    p.openUI(ui);
    yaz(ad, s);
    ciz(p.getUIContext(), s);
    p.getUIContext().sendToPlayer();
}
```
