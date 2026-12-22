# Proje P8: Günlük görevler

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](gunluk-gorev-3.md) · [sonraki](gunluk-gorev-5.md)

## Adım 4: panel ve ödül

```javascript
function main(c)
{
    var p = c.getSubject();

    if (p && p.isPlayer()) ac(c, p);
}

function ac(c, p)
{
    var gorevler = gununGorevleri(), k = kayitOku(p);
    var ui = mappet.createUI(c, "handler").background();

    ui.label("§lGünün görevleri").rx(0.5, -120).ry(0.5, -60).wh(240, 14);

    for (var i = 0; i < gorevler.length; i++)
    {
        var bitti = k.ilerleme[i] >= gorevler[i].adet, y = -40 + i * 26;

        ui.label((bitti ? "§a" : "§f") + gorevler[i].ad + " §7" + k.ilerleme[i] + "/" + gorevler[i].adet)
            .rx(0.5, -120).ry(0.5, y).wh(160, 20).labelAnchor(0, 0.5);

        ui.button(k.alindi[i] ? "Alındı" : "Ödülü al").id("al" + i)
            .rx(0.5, 45).ry(0.5, y).wh(75, 20).enabled(bitti && !k.alindi[i]);
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast());

    if (son.indexOf("al") !== 0) return;

    var i = parseInt(son.substring(2), 10), g = gununGorevleri()[i], k = kayitOku(p);

    if (!g || k.alindi[i] || k.ilerleme[i] < g.adet) { ac(c, p); return; }

    k.alindi[i] = true;
    kayitYaz(p, k);
    p.giveItem(mappet.createItem(g.odul[0], g.odul[1]));
    ac(c, p);
}
```

Butonun pasif olması yalnızca görüntüdür; `handler` aynı koşulları yeniden sınar. Bu denetim gece yarısını da çözer: panel dünden açık kaldıysa kayıt yeni güne ait gelir, ilerleme sıfırdır ve ödül verilmez.

## Bağlama

`kirildi` fonksiyonu `block_break`, `oldu` fonksiyonu `entity_death` tetikleyicisine eklenir. Panel bir eşyaya, NPC'ye ya da komuta bağlanır.
