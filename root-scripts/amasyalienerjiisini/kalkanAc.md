# amasyalienerjiisini.js — kalkanAc() (satır 437)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function kalkanAc(c, p)
{
    var st = p.getStates();

    if (!kullanabilirMi(p)) { mesaj(p, "Bu g\u00fcc\u00fc kullanamazs\u0131n."); return false; }
    if (kalkanDurumu(st) === 1) return false;

    var now = simdi();

    if (now < num(st, "eb_skc", 0)) { mesaj(p, "Kalkan yeniden kuruluyor: " + Math.ceil((num(st, "eb_skc", 0) - now) / 1000) + " sn"); return false; }

    var enerji = enerjiOku(st);

    if (enerji < AYAR.kalkanMaliyet) { mesaj(p, "Kalkan i\u00e7in enerji yetersiz! (" + AYAR.kalkanMaliyet + " gerekir)"); return false; }

    enerjiYaz(st, enerji - AYAR.kalkanMaliyet);
    st.setNumber("eb_sk", 1);
    st.setNumber("eb_sp", AYAR.kalkanHavuz);
    st.setNumber("eb_lt", now);
    st.setNumber("eb_lasthp", Number(p.getHp()));
    st.setNumber("eb_hurt", 0);

    var w = p.getWorld();
    var pos = p.getPosition();

    ses(w, "minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 1.0, 1.5);
    par(w, "endRod", pos.x, pos.y + 1, pos.z, 40, 1.4, 1.0, 1.4, 0.15);
    mesaj(p, "Enerji kalkan\u0131 a\u00e7\u0131ld\u0131!");

    loopBaslat(c, p);

    return true;
}
```
