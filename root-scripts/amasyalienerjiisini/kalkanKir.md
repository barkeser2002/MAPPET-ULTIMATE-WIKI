# amasyalienerjiisini.js — kalkanKir() (satır 490)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function kalkanKir(c, p)
{
    var st = p.getStates();
    var w = p.getWorld();
    var pos = p.getPosition();
    var col = RENKLER[ayarOku(st).col].c;

    st.setNumber("eb_sk", 2);
    st.setNumber("eb_sp", 0);
    st.setNumber("eb_skc", simdi() + AYAR.kalkanBeklemeSn * 1000);
    istat(st, "eb_st_brk", 1);
    enerjiYaz(st, num(st, "eb_e", 0));
    efektAl(p, "resistance");

    ses(w, "minecraft:block.glass.break", pos.x, pos.y, pos.z, 1.2, 0.7);
    ses(w, "minecraft:entity.generic.explode", pos.x, pos.y, pos.z, 0.6, 1.3);
    par(w, "explode", pos.x, pos.y + 1.2, pos.z, 3, 0.8, 0.6, 0.8, 0.0);

    for (var i = 0; i < 70; i++)
    {
        var th = rnd(0, Math.PI * 2), ph = Math.acos(rnd(-1, 1)), r = AYAR.kalkanYaricap;

        toz(w, pos.x + r * Math.sin(ph) * Math.cos(th), pos.y + 1.2 + r * Math.cos(ph), pos.z + r * Math.sin(ph) * Math.sin(th), col);
    }

    mesaj(p, "KALKAN K\u0130R\u0130LDI! " + AYAR.kalkanBeklemeSn + " sn sonra yeniden kurulabilir.");
}
```
