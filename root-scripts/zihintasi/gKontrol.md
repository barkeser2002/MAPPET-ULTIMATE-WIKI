# zihintasi.js — gKontrol() (satır 445)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- 1) KONTROL
function gKontrol(c, p, st, ayar)
{
    var hd = hedefAl(p, ayar.rng, ayar);

    if (hd.err !== "") return hedefYoksa(p, hd);

    var h = hd.h;
    var rec = tutEkle(c, p, h, ayar.mod === 1 ? "takip" : "kukla", ayar.sure);

    if (rec === null) return false;

    var pos = h.getPosition();

    try { h.lockPosition(pos.x, pos.y, pos.z); } catch (err) { }

    var w = p.getWorld();

    ses(w, "minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 1.0, 0.6);
    ses(w, "minecraft:entity.enderdragon.growl", pos.x, pos.y, pos.z, 0.5, 1.6);
    par(w, "endRod", pos.x, pos.y + 1.7, pos.z, 24, 0.4, 0.4, 0.4, 0.15);

    if (ayar.notify && h.isPlayer())
    {
        try { h.sendTitleDurations(5, 50, 20); h.sendTitle(SS + "6" + SS + "lZ\u0130HN\u0130N ELE GE\u00c7\u0130R\u0130LD\u0130"); h.sendSubtitle(SS + "7Bir yabanc\u0131 seni y\u00f6nlendiriyor"); } catch (e2) { }
    }

    mesaj(p, h.getName() + " zihnin kontrol\u00fc alt\u0131nda (" + (ayar.mod === 1 ? "takip" : "kukla") + ").");
    loopBaslat(c, p);

    return true;
}
```
