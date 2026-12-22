# spawn.js — auraAc() (satır 521)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- AURA
function auraAc(c, p)
{
    var st = p.getStates();

    if (auraAcik(st)) return true;

    if (enerjiOku(st) < 5) { mesaj(p, "Nekroplazma yetersiz."); return false; }

    st.setNumber("hs_on", 1);
    enerjiYaz(st, enerjiOku(st));

    var w = p.getWorld();
    var pos = p.getPosition();

    ses(w, "minecraft:entity.wither.spawn", pos.x, pos.y, pos.z, 0.6, 1.6);
    ses(w, "minecraft:entity.enderdragon.growl", pos.x, pos.y, pos.z, 0.5, 1.5);

    for (var i = 0; i < 60; i++) toz(w, pos.x + rnd(-0.6, 0.6), pos.y + rnd(0, 2.1), pos.z + rnd(-0.6, 0.6), i % 3 === 0 ? SARI : YESIL);

    par(w, "flame", pos.x, pos.y + 0.2, pos.z, 20, 0.4, 0.2, 0.4, 0.06);
    mesaj(p, "Hellspawn uyand\u0131! Hasarlar\u0131n %25 artt\u0131.");
    loopBaslat(c, p);

    return true;
}
```
