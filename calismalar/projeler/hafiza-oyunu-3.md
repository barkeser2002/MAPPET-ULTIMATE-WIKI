# Proje P1: Hafıza oyunu

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](hafiza-oyunu-2.md) · [sonraki](hafiza-oyunu-4.md)

## Adım 2: ekranı durumdan kurma

```javascript
function yuz(s, i)
{
    return (s.es[i] === 1 || s.acik.indexOf(i) >= 0) ? SEMBOL[s.kart[i]] : "§8?";
}

function baslik(p, s)
{
    var rekor = p.getStates().getNumber("hafiza_rekor");

    if (s.bulunan === 8) return "§aBitti: " + s.hamle + " hamle";

    return "§fHamle: " + s.hamle + (rekor > 0 ? " §7(rekor " + rekor + ")" : "");
}

function ac(c, p, s)
{
    var ui = mappet.createUI(c, "handler").background().paused(false);

    ui.label(baslik(p, s)).id("bilgi").rx(0.5, -70).ry(0.5, -92).wh(140, 14).labelAnchor(0.5, 0.5);

    for (var i = 0; i < 16; i++)
    {
        ui.button(yuz(s, i)).id("k" + i).rx(0.5, -70 + (i % 4) * 36)
            .ry(0.5, -74 + Math.floor(i / 4) * 36).wh(32, 32).enabled(s.es[i] !== 1);
    }

    ui.button("Yeni oyun").id("yeni").rx(0.5, -70).ry(0.5, 74).wh(140, 20);
    p.openUI(ui, true);
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName()), s = yukle(ad);

    if (!s || s.bulunan === 8) s = yeniOyun(s ? s.jeton : 0);
    if (s.acik.length === 2) s.acik = [];         // menü kapalıyken yarım kalmış çift

    kaydet(ad, s);
    ac(c, p, s);
}
```

`yuz` tek karar noktasıdır: bir kart ne zaman görünür? Kurarken de güncellerken de o çağrılır. Kartın sütunu `i % 4`, satırı `Math.floor(i / 4)`.
