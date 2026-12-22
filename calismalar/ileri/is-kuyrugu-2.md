# Çalışma İ7: Büyük işi tick'lere bölme

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](is-kuyrugu.md) · [sonraki](is-kuyrugu-3.md)

## Çözüm

```javascript
var EN = 41, YUKSEKLIK = 20, TICK_BASI = 800;
var KAYNAK = { "minecraft:water": true, "minecraft:flowing_water": true };

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var iz = p.rayTraceBlock(32);

    if (iz.isMissed()) { p.send("§cBir bloğa bak."); return; }
    if (mappet.get("is_etkin")) { p.send("§cBaşka bir iş sürüyor."); return; }

    var b = iz.getBlock(), yari = Math.floor(EN / 2);

    var is = {
        kimlik: Date.now(), ad: String(p.getName()),
        x: b.x - yari, y: b.y, z: b.z - yari,
        n: 0, toplam: EN * EN * YUKSEKLIK, degisen: 0, tur: 0
    };

    mappet.set("is_etkin", is.kimlik);
    adim(c, is);
}

function adim(c, is)
{
    if (mappet.get("is_etkin") !== is.kimlik) return;

    try { parcaYap(c.getWorld(), is); }
    catch (e)
    {
        mappet.set("is_etkin", null);
        haber(c, is, "§cİş hatayla durdu: " + e);
        return;
    }

    if (is.n >= is.toplam)
    {
        mappet.set("is_etkin", null);
        haber(c, is, "§aBitti, " + is.degisen + " blok değişti.");
        return;
    }

    if (is.tur++ % 20 === 0) haber(c, is, "§7%" + Math.floor(is.n * 100 / is.toplam));

    c.scheduleScript(0, function (e) { adim(e, is); });      // içeriden 0 + 1: her tick
}
```
