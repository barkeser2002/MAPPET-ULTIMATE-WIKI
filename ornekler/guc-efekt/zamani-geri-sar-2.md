# Örnek: Zamanı geri sarma

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](zamani-geri-sar.md) · [sonraki](zamani-geri-sar-3.md)

```javascript
function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var ad = String(p.getName());

    if (SARIYOR[ad]) return;

    if (!ACIK[ad] || p.isSneaking())
    {
        var no = acKapa(p, "Zaman kaydı");

        GECMIS[ad] = [];

        if (no) kaydet(c, ad, no);

        return;
    }

    if (GECMIS[ad].length < 10)
    {
        p.sendActionBar("§7Henüz yeterli kayıt yok");
        return;
    }

    if (!hazirMi(p, "gerisar_bekleme", AYAR.bekleme)) return;

    SARIYOR[ad] = true;
    ses(p.getWorld(), "block.portal.trigger", p.getPosition(), 0.5, 2);
    sar(c, ad, GECMIS[ad], enCokCan(GECMIS[ad]));
}

function enCokCan(liste)
{
    var can = 0;

    for (var i = 0; i < liste.length; i++) can = Math.max(can, liste[i].can);

    return can;
}

function kaydet(c, ad, no)
{
    var p = acikOyuncu(c, ad, no);

    if (!p)
    {
        if (!ACIK[ad]) delete GECMIS[ad];       // kapandı ya da çıktı: belleği boşalt
        return;
    }

    if (!SARIYOR[ad]) ekle(GECMIS[ad], p);

    c.scheduleScript(AYAR.aralik - 1, function (ctx) { kaydet(ctx, ad, no); });
}

function ekle(liste, p)
{
    var pos = p.getPosition(), son = liste[liste.length - 1];
    var k = { x: pos.x, y: pos.y, z: pos.z, yaw: p.getYaw(), pitch: p.getPitch(), can: p.getHp(), boyut: p.getDimension() };

    // ışınlanma, ölüm ya da boyut değişimi: eski yol artık geçersiz
    if (son && (son.boyut !== k.boyut || uzaklik(son, k) > 12)) liste.length = 0;

    liste.push(k);

    if (liste.length > AYAR.sure * 20 / AYAR.aralik) liste.shift();
}
```
