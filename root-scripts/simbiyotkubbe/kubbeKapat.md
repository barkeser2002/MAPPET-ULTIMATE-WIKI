# simbiyotkubbe.js — kubbeKapat() (satır 302)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
function kubbeKapat(c, p)
{
    var st = ST(c);

    if (!aktifMi(st)) return false;
    if (num(st, "kb.faz", 0) === 3) return false;

    st.setNumber("kb.faz", 3);
    st.setNumber("kb.ft", simdi());
    st.setNumber("kb.rampa", 0);
    st.setNumber("kb.tf", 0);

    herkeseBaslik(c, SS + "e" + SS + "l\u2600 G\u00dcNE\u015e DO\u011eUYOR", SS + "7Simbiyot kubbe \u00e7\u00f6z\u00fcl\u00fcyor",
        SS + "e[Kubbe] " + SS + "fKubbe \u00e7\u00f6z\u00fcl\u00fcyor, g\u00fcne\u015f geri d\u00f6n\u00fcyor.", "minecraft:block.beacon.deactivate", 0.7);

    loopBaslat(c);

    return true;
}
```
