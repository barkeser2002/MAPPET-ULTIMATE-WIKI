# Örnek: Gelişen silah

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](gelisen-silah.md) · [sonraki](gelisen-silah-3.md)

```javascript
function main(c)
{
    var kurban = c.getSubject(), vuran = c.getObject();

    if (ICERIDE || !vuran || !vuran.isPlayer() || !hedefMi(kurban, vuran)) return;

    var silah = vuran.getMainItem();

    if (!silah || silah.isEmpty() || !silah.hasData()) return;

    // hasar vermeyen hızlı tıklamalar ve savurmanın yan hedefleri deneyim kazandırmaz
    var ad = String(vuran.getName()), simdi = Date.now();

    if (simdi - (SON[ad] || 0) < 450) return;

    SON[ad] = simdi;

    var veri = silah.getData();
    var seviye = Math.max(1, veri.getInt("gs_seviye")), xp = veri.getInt("gs_xp");
    var hasar = Number(c.getValue("damage")) || 0;

    xp += Math.max(1, Math.round(hasar));

    if (kurban.getHp() - hasar <= 0) xp += AYAR.oldurme;

    var atladi = false;

    while (seviye < AYAR.enCok && xp >= gereken(seviye))
    {
        xp -= gereken(seviye);
        seviye++;
        atladi = true;
    }

    veri.setInt("gs_seviye", seviye);
    veri.setInt("gs_xp", Math.floor(xp));

    yaz(silah, seviye, xp);
    vuran.setMainItem(silah);

    if (atladi) kutla(c, vuran, seviye);
    else vuran.sendActionBar("§7Sv. §e" + seviye + " " + cubuk(xp / gereken(seviye), 20, "§b"));

    guc(c, vuran, kurban, seviye);
}

function gereken(seviye)
{
    return Math.round(AYAR.taban * Math.pow(AYAR.katsayi, seviye - 1));
}
```
