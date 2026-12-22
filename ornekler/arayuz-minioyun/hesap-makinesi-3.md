# Örnek: Hesap makinesi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](hesap-makinesi-2.md) · [sonraki](hesap-makinesi-4.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var s = oku(String(p.getName()));
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5);

    g.rect(0, 0, W, H, 0xf01c1c1e);
    g.rect(6, 6, W - 12, 34, 0xff0b0b0c);

    ui.label(ustYazi(s)).id("ust").rx(0.5, -W / 2 + 10).ry(0.5, -H / 2 + 9).wh(W - 20, 10)
        .labelAnchor(1, 0.5).color(0x8a8a8e);
    ui.label(s.ekran).id("ekran").rx(0.5, -W / 2 + 10).ry(0.5, -H / 2 + 22).wh(W - 20, 14)
        .labelAnchor(1, 0.5).color(0xffffff);

    for (var i = 0; i < TUSLAR.length; i++)
    {
        var b = ui.button(TUSLAR[i]).id("t_" + i);
        var renk = i % 4 === 3 ? 0xe08a1e : (i < 4 ? 0x5a5a5e : 0x333336);

        b.rx(0.5, -W / 2 + 6 + (i % 4) * 30).ry(0.5, -H / 2 + 46 + Math.floor(i / 4) * 25).wh(28, 23);
        b.background(renk);
    }

    var kok = ui.getCurrent();

    for (i = 0; i < KLAVYE.length; i++) kok.keybind(KLAVYE[i][0], "k" + KLAVYE[i][1], KLAVYE[i][1]);

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || ""), tus = String(ctx.getHotkey() || "");
    var k = tus !== "" ? tus.substring(1) : TUSLAR[Number(son.substring(2))];

    if (!k) return;

    var ad = String(p.getName()), s = oku(ad);

    bas(s, k);
    yaz(ad, s);
    ctx.get("ekran").label(s.ekran);
    ctx.get("ust").label(ustYazi(s));
}

function ustYazi(s) { return s.sol === null ? "" : kisalt(s.sol) + " " + s.islem; }
```
