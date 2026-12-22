# Örnek: Gelişen silah

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](gelisen-silah-2.md) · [sonraki](gelisen-silah-4.md)

```javascript
// Ad ve açıklama satırlarını baştan yazar
function yaz(silah, seviye, xp)
{
    var renk = seviye >= 8 ? "§d" : seviye >= 6 ? "§c" : seviye >= 4 ? "§6" : seviye >= 2 ? "§b" : "§f";

    silah.setDisplayName(renk + "§l" + AYAR.ad + " §7[" + seviye + "]");
    silah.clearAllLores();

    if (seviye < AYAR.enCok) silah.addLore("§7Deneyim: §f" + Math.floor(xp) + "§7/§f" + gereken(seviye));
    else silah.addLore("§eEn yüksek seviye");

    for (var i = 0; i < OZELLIKLER.length; i++)
    {
        var o = OZELLIKLER[i];

        silah.addLore(seviye >= o.seviye ? o.ad : "§8" + o.seviye + ". seviyede açılır");
    }
}

function guc(c, p, e, seviye)
{
    if (seviye >= 4) e.setBurning(3);
    if (seviye >= 6) p.setHp(Math.min(p.getMaxHp(), p.getHp() + 1));
    if (seviye < 2) return;

    // ek hasar: silahın kendi vuruşu birazdan işleyecek, ona en az 1 can bırakılır
    e.setHp(Math.max(Math.min(1, e.getHp()), e.getHp() - seviye * 0.5));

    if (seviye < 8) return;

    // savurmanın yan hedefleri 10 tick korunur, dalga ondan sonra gelir
    c.scheduleScript(11, function (ctx)
    {
        ICERIDE = true;
        dalga(ctx.getWorld(), p, e);
        ICERIDE = false;
    });
}

function dalga(w, p, e)
{
    var m = govde(e), liste = canlilar(w, m, 3, p);

    halka(w, [0.9, 0.3, 1], m, 3, 30, 0);

    for (var i = 0; i < liste.length; i++)
    {
        if (!liste[i].isSame(e)) liste[i].damageAs(p, 3);
    }
}
```
