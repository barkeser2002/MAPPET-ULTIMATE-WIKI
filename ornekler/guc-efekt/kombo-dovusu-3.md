# Örnek: Kombo dövüşü

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](kombo-dovusu-2.md) · [sonraki](kombo-dovusu-4.md)

```javascript
function cak(c, p, e)
{
    sonra(c, e, function () { hizVer(e, 0, -1.4, 0); });

    // asıl hedef vuruştan sonra 10 tick korunur; onun payı 11. tick'te gelir
    c.scheduleScript(11, function (ctx)
    {
        ICERIDE = true;
        if (e.getHp() > 0) e.damageAs(p, AYAR.bitirisHasar);
        ICERIDE = false;
    });

    // yere inmesi için 6 tick bekle, sonra dalgayı yay
    c.scheduleScript(6, function (ctx)
    {
        var w = ctx.getWorld(), m = e.getPosition(), liste = canlilar(w, m, 3, p);

        fx(w, "largeexplode", m, 2, 0.4, 0);
        halka(w, "crit", { x: m.x, y: m.y + 0.2, z: m.z }, 2.5, 30, 0);
        ses(w, "entity.generic.explode", m, 0.8, 1.2);

        ICERIDE = true;

        for (var i = 0; i < liste.length; i++)
        {
            if (!liste[i].isSame(e)) liste[i].damageAs(p, AYAR.bitirisHasar);
        }

        ICERIDE = false;
    });
}

// Vuruşun kendi itmesi bu tick'te işler ve bizimkini ezer; o yüzden bir tick sonra uygula
function sonra(c, e, f)
{
    c.scheduleScript(1, function (ctx) { if (e.getHp() > 0) f(); });
}
```

Kullandığı [ortak yardımcılar](ortak-yardimcilar.md): `govde`, `hedefMi`, `canlilar`, `hizVer`, `fx`, `toz`, `nokta`, `halka`, `ses`. Kodu sayfadan kopyalıyorsan bunları da altına ekle; tam dosyada hazırdır.
