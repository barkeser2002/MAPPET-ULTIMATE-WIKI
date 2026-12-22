# spawnpelerin.js — kostumCagir() (satır 317)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function kostumCagir(c, p)
{
    var st = p.getStates();

    if (kostumAcik(st)) return true;

    if (enerjiOku(st) < 5) { mesaj(p, "Nekroplazma yetersiz."); return false; }

    st.setNumber("lt_on", 1);
    enerjiYaz(st, enerjiOku(st));

    var w = p.getWorld();
    var pos = p.getPosition();

    ses(w, "minecraft:entity.wither.spawn", pos.x, pos.y, pos.z, 0.6, 1.6);
    ses(w, "minecraft:entity.enderdragon.growl", pos.x, pos.y, pos.z, 0.5, 1.4);
    par(w, "largesmoke", pos.x, pos.y + 1, pos.z, 24, 0.5, 0.8, 0.5, 0.04);

    for (var i = 0; i < 50; i++) toz(w, pos.x + rnd(-0.5, 0.5), pos.y + rnd(0, 2), pos.z + rnd(-0.5, 0.5), i % 3 === 0 ? KIRMIZI : KARA);

    mesaj(p, "Leetha seni sard\u0131. Form: " + FORM[ayarOku(st).form].ad);
    loopBaslat(c, p);

    return true;
}
```
