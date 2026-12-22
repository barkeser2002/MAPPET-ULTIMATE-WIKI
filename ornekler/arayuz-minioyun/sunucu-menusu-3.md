# Örnek: Sunucu menüsü

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](sunucu-menusu-2.md) · [sonraki](sunucu-menusu-4.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var satir = Math.ceil(MENU.length / SUTUN);
    var W = SUTUN * (BW + ARA) + ARA + 8;
    var H = satir * (BH + ARA) + ARA + 34;
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5);

    g.gradient(0, 0, W, H, 0xee1b2233, 0xee0f141f);
    g.rect(0, 0, W, 2, 0xff4f8cff);
    g.text("§l" + BASLIK, W / 2, 10, 0xffffffff, 0.5, 0);

    for (var i = 0; i < MENU.length; i++)
    {
        var x = Math.round(-W / 2 + ARA + 4 + (i % SUTUN) * (BW + ARA));
        var y = Math.round(-H / 2 + 28 + Math.floor(i / SUTUN) * (BH + ARA));
        var b = ui.button(MENU[i].yazi).id("m_" + i);

        b.rx(0.5, x).ry(0.5, y).wh(BW, BH).tooltip(MENU[i].ipucu);
        b.background(MENU[i].renk);

        if (MENU[i].yetki && !yetkiliMi(p)) b.enabled(false);
        if (MENU[i].birKez && p.getStates().getNumber("menu_alindi_" + MENU[i].birKez) === 1) b.enabled(false);
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son.indexOf("m_") !== 0) return;

    var sira = Number(son.substring(2));

    if (MENU[sira]) calistir(c, p, MENU[sira]);
}
```
