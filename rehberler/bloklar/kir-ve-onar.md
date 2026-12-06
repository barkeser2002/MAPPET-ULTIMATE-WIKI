# Rehber: Kır ve onar: geçici yıkım

[← Bloklar ve dünya](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](kir-ve-onar-2.md)

Güçlerin haritayı kalıcı bozmaması için kırılan her blok kaydedilir ve bir süre sonra yerine konur. Üç adım: kaydet, sil, zamanla geri koy.

Kayıt düz bir dizide tutulur: her blok için beş sayı (x, y, z, kimlik sırası, meta). Kimlikler ayrı bir listede bir kez saklanır, böylece dizi küçük kalır.

```javascript
function kraterAc(c, world, tx, ty, tz, boyut, derinlik)
{
    var bloklar = [], idListe = [], idHarita = {};
    var minY = 255, maxY = 0;

    for (var dx = -boyut; dx <= boyut; dx++)
    for (var dz = -boyut; dz <= boyut; dz++)
    for (var dy = 0; dy > -derinlik; dy--)
    {
        var x = tx + dx, y = ty + dy, z = tz + dz;

        if (y < 0 || y > 255) continue;

        var b = world.getBlock(x, y, z);

        if (b === null || b.isAir()) continue;

        var id = b.getBlockId();

        if (id === "minecraft:bedrock") continue;

        var sira = idHarita[id];

        if (sira === undefined) { sira = idListe.length; idHarita[id] = sira; idListe.push(id); }

        bloklar.push(x, y, z, sira, b.getMeta());

        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
    }

    c.setValue("bloklar", bloklar);
    c.setValue("idListe", idListe);
    c.setValue("onarY", minY);
    c.setValue("onarMaxY", maxY);

    var hava = mappet.createBlockState("minecraft:air", 0);

    for (var i = 0; i < bloklar.length; i += 5) world.setBlock(hava, bloklar[i], bloklar[i + 1], bloklar[i + 2]);
}
```

Onarım aşağıdan yukarı, her adımda bir katman:
