# spawn.js — isinAt() (satır 496)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- 3) OLUMCUL ISIN
function isinAt(c, p)
{
    var st = p.getStates();

    if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return false; }

    var ayar = ayarOku(st);

    if (!bekKontrol(p, st, "isin")) return false;
    if (!ode(p, st, "isin", AYAR.maliyet.isin, ayar)) return false;

    var w = p.getWorld();
    var pos = p.getPosition();

    kuyrugaEkle(p, { t: "ir", tt0: Number(w.getTotalTime()), dur: Math.round(ayar.isure * 20), nxt: 0 });

    ses(w, "minecraft:entity.guardian.attack", pos.x, pos.y, pos.z, 1.0, 0.5);
    ses(w, "minecraft:entity.wither.spawn", pos.x, pos.y, pos.z, 0.5, 1.8);
    mesaj(p, "\u00d6L\u00dcMC\u00dcL I\u015eIN!");
    loopBaslat(c, p);

    return true;
}
```
