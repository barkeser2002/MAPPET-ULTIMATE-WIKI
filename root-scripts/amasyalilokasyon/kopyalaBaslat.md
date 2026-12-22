# amasyalilokasyon.js — kopyalaBaslat() (satır 186)

[← amasyalilokasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  KOPYALA
// ---------------------------------------------------------------------
function kopyalaBaslat(c, p, r)
{
    var name = p.getName();
    var pos = p.getPosition();
    var px = Math.floor(pos.x);
    var py = Math.floor(pos.y);
    var pz = Math.floor(pos.z);

    var x1 = px - r, x2 = px + r;
    var z1 = pz - r, z2 = pz + r;
    var y1 = Math.max(0, py - r);
    var y2 = Math.min(255, py + r);

    var world = p.getWorld();

    // 1) Bloklari Mappet'in schematic sistemiyle kopyala (hizli) ve dosyaya kaydet
    try
    {
        var schem = world.createSchematic();
        schem.loadFromWorld(x1, y1, z1, x2, y2, z2).saveToFile(schemName(name));
    }
    catch (e)
    {
        msg(p, S + "cBloklar kopyalanamad\u0131: " + e);
        return;
    }

    // 2) Sandik/varil vb. icin tarama isi olustur (tick tick taranir)
    var meta = {
        r: r,
        w: x2 - x1 + 1,
        h: y2 - y1 + 1,
        d: z2 - z1 + 1,
        dy: py - y1,      // kopyalarkenki konumun bolgenin tabanina uzakligi
        tiles: [],
        done: false
    };
    saveClip(name, meta);

    var job = { x1: x1, y1: y1, z1: z1, x2: x2, y2: y2, z2: z2, cx: x1, cy: y1, cz: z1, tiles: [] };
    mappet.set(jobKey(name), JSON.stringify(job));

    msg(p, S + "eBloklar kopyaland\u0131 (" + meta.w + "x" + meta.h + "x" + meta.d + "). Sand\u0131klar taran\u0131yor...");

    // Zaten calisan bir tarama dongusu yoksa baslat
    if (!mappet.get(runKey(name)))
    {
        mappet.set(runKey(name), true);
        c.scheduleScript("tarama", 1);
    }
}
```
