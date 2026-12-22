# amasyalilokasyon.js — yapistir() (satır 324)

[← amasyalilokasyon.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](yapistir-2.md)

```javascript
// ---------------------------------------------------------------------
//  YAPISTIR
// ---------------------------------------------------------------------
function yapistir(c, p)
{
    var name = p.getName();
    var clip = loadClip(name);

    if (clip == null)
    {
        msg(p, S + "cPano bo\u015f! \u00d6nce bir b\u00f6lge kopyala.");
        return;
    }
    if (!clip.done)
    {
        msg(p, S + "eSand\u0131k taramas\u0131 h\u00e2l\u00e2 s\u00fcr\u00fcyor, birka\u00e7 saniye bekle.");
        return;
    }

    var pos = p.getPosition();
    var px = Math.floor(pos.x);
    var py = Math.floor(pos.y);
    var pz = Math.floor(pos.z);

    // Kopyalarkenki konum, bolgede ayni yere denk gelecek sekilde yapistir
    var bx = px - clip.r;
    var by = py - clip.dy;
    var bz = pz - clip.r;

    var world = p.getWorld();

    try
    {
        var schem = world.createSchematic();
        schem.loadFromFile(schemName(name)).place(bx, by, bz, true, PLACE_AIR);
    }
    catch (e)
    {
        msg(p, S + "cBloklar yap\u0131\u015ft\u0131r\u0131lamad\u0131: " + e);
        return;
    }

    // Konteyner icerikleri
    var ok = 0;

    for (var i = 0; i < clip.tiles.length; i++)
    {
        var t = clip.tiles[i];
        var tx = bx + t.x;
        var ty = by + t.y;
        var tz = bz + t.z;

        try
        {
            var data = mappet.createCompound(t.d);

            // Tile verisi icindeki koordinatlari yeni konuma cevir
            data.setInt("x", tx);
            data.setInt("y", ty);
            data.setInt("z", tz);
```
