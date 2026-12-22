# Örnek: Zincir şimşek

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](zincir-simsek.md) · [sonraki](zincir-simsek-3.md)

```javascript
function sicra(c, ad, nereden, hedef, vurulan, sira, hasar)
{
    var p = c.getServer().getPlayer(ad);

    if (!p || hedef.getHp() <= 0) return;

    var w = c.getWorld(), m = govde(hedef);

    vurulan[String(hedef.getUniqueId())] = true;

    simsek(w, nereden, m);
    fx(w, "fireworksSpark", m, 12, 0.3, 0.15);
    ses(w, "entity.lightning.impact", m, 0.7, 1.4 + sira * 0.08);

    hedef.damageAs(p, hasar * (hedef.isInWater() ? 1.5 : 1));

    if (sira >= AYAR.enCok) return;

    var yeni = enYakin(w, m, vurulan, p);

    if (!yeni) return;

    c.scheduleScript(2, function (ctx) { sicra(ctx, ad, m, yeni, vurulan, sira + 1, hasar * AYAR.azalma); });
}

// Henüz vurulmamış en yakın canlı
function enYakin(w, m, vurulan, p)
{
    var liste = canlilar(w, m, AYAR.sicrama, p), enIyi = null, enAz = AYAR.sicrama + 1;

    for (var i = 0; i < liste.length; i++)
    {
        var uz = uzaklik(govde(liste[i]), m);

        if (vurulan[String(liste[i].getUniqueId())] || uz >= enAz) continue;

        enAz = uz;
        enIyi = liste[i];
    }

    return enIyi;
}

// Kırık çizgi: yol parçalara bölünür, ara noktalar rastgele kaydırılır
function simsek(w, a, b)
{
    var n = Math.max(2, Math.ceil(uzaklik(a, b) / 1.2)), once = a;

    for (var i = 1; i <= n; i++)
    {
        var t = i / n, k = i === n ? 0 : 0.45;
        var ara = {
            x: a.x + (b.x - a.x) * t + (Math.random() * 2 - 1) * k,
            y: a.y + (b.y - a.y) * t + (Math.random() * 2 - 1) * k,
            z: a.z + (b.z - a.z) * t + (Math.random() * 2 - 1) * k
        };

        cizgi(w, i % 2 ? ACIK_MAVI : BEYAZ, once, ara, 0.15);
        once = ara;
    }
}
```
