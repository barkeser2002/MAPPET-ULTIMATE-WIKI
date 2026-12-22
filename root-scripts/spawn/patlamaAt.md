# spawn.js — patlamaAt() (satır 416)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- 1) NECROPLASM PATLAMASI
function patlamaAt(c, p)
{
    var st = p.getStates();

    if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanma yetkin yok."); return false; }

    var ayar = ayarOku(st);

    if (!bekKontrol(p, st, "patlama")) return false;
    if (!ode(p, st, "patlama", AYAR.maliyet.patlama[ayar.boy], ayar)) return false;

    var look = birim([Number(p.getLook().x), Number(p.getLook().y), Number(p.getLook().z)]);
    var pos = p.getPosition();
    var w = p.getWorld();

    kuyrugaEkle(p, {
        t: "bl", x: pos.x + look[0] * 1.4, y: pos.y + Number(p.getEyeHeight()) - 0.1 + look[1] * 1.4, z: pos.z + look[2] * 1.4,
        dx: look[0], dy: look[1], dz: look[2], kal: ayar.rng, R: AYAR.patlamaYaricap[ayar.boy],
        dmg: AYAR.hasarPatlama[ayar.dmg] * AYAR.boyCarpan[ayar.boy], boy: ayar.boy
    });

    ses(w, "minecraft:entity.wither.shoot", pos.x, pos.y, pos.z, 1.0, 0.6);
    ses(w, "minecraft:entity.blaze.shoot", pos.x, pos.y, pos.z, 0.8, 0.5);
    par(w, "flame", pos.x + look[0], pos.y + 1.4, pos.z + look[2], 10, 0.15, 0.15, 0.15, 0.05);

    loopBaslat(c, p);

    return true;
}
```
