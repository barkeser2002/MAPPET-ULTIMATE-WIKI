# zihintasi.js — kalkanToggle() (satır 639)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- 7) KALKAN
function kalkanToggle(c, p, st, g)
{
    var w = p.getWorld();
    var pos = p.getPosition();

    if (kalkanVar(st))
    {
        st.setNumber("zt_sk", 0);
        ses(w, "minecraft:block.beacon.deactivate", pos.x, pos.y, pos.z, 0.7, 1.4);
        mesaj(p, "Zihin kalkan\u0131 kapat\u0131ld\u0131.");

        return true;
    }

    var e = enerjiOku(st);

    if (e < g.maliyet) { mesaj(p, "Zihin enerjisi yetersiz! (" + g.maliyet + " gerekir)"); return false; }

    enerjiYaz(st, e - g.maliyet);
    st.setNumber("zt_sk", 1);
    ses(w, "minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 0.8, 1.6);
    par(w, "endRod", pos.x, pos.y + 2.2, pos.z, 20, 0.4, 0.2, 0.4, 0.1);
    mesaj(p, "Zihin kalkan\u0131 a\u00e7\u0131ld\u0131: zihnin korunuyor.");
    loopBaslat(c, p);

    return true;
}
```
