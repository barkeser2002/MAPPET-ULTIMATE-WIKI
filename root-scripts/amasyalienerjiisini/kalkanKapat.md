# amasyalienerjiisini.js — kalkanKapat() (satır 471)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function kalkanKapat(c, p, neden)
{
    var st = p.getStates();

    if (kalkanDurumu(st) !== 1) return;

    st.setNumber("eb_sk", 0);
    enerjiYaz(st, num(st, "eb_e", 0));
    efektAl(p, "resistance");

    var w = p.getWorld();
    var pos = p.getPosition();

    ses(w, "minecraft:block.beacon.deactivate", pos.x, pos.y, pos.z, 0.9, 1.3);
    par(w, "cloud", pos.x, pos.y + 1, pos.z, 20, 1.0, 0.8, 1.0, 0.05);

    if (neden !== "") mesaj(p, neden);
}
```
