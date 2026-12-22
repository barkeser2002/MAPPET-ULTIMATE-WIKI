# Örnek: Bölge koruma

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](bolge-koruma-2.md) · [sonraki](bolge-koruma-4.md)

## Kod (devam)

```javascript
// Oyuncunun ekranı kapıyı açılmış sanır; üst yarıya tıklandıysa oyun alt yarıyı düzeltmez.
// Alt yarıyı aynı anda değiştirip geri koymak gerçek hâlini yeniden yollatır
function tazele(c)
{
    var blok = String(c.getValue("block")), x = Number(c.getValue("x")), y = Number(c.getValue("y")) - 1, z = Number(c.getValue("z"));

    if (!/_door$/.test(blok) || (Number(c.getValue("meta")) & 8) !== 8) return;

    var w = c.getWorld(), alt = w.getBlock(x, y, z);

    if (String(alt.getBlockId()) !== blok) return;

    w.setBlock(mappet.createBlockState(blok, alt.getMeta() ^ 4), x, y, z);
    w.setBlock(mappet.createBlockState(blok, alt.getMeta()), x, y, z);
}

// Kova block_place çalıştırmaz: su ve lav, eşya tıklamasında durdurulur
function kova(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var e = String(c.getValue("hand")) === "off" ? p.getOffItem() : p.getMainItem();

    if (!/(:|water_|lava_)bucket$|bucketfilled$/.test(String(e.getItem().getId()))) return;      // süt kovası serbest

    var bakis = p.rayTraceBlock(6);

    if (!bakis.isBlock()) return;

    var b = bakis.getBlock();

    if (izinli(c, p, b.x, b.y, b.z)) return;

    c.cancel();
    p.sendActionBar("§cBu bölge korumalı.");
}
```
