# simbiyotkubbe.js — kubbeAc() (satır 266)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
function kubbeAc(c, p)
{
    var st = ST(c);

    if (!yetkili(p)) { p.send(SS + "5[Kubbe] " + SS + "fBu g\u00fcc\u00fc kullanma yetkin yok."); return false; }
    if (aktifMi(st)) { p.send(SS + "5[Kubbe] " + SS + "fKubbe zaten a\u00e7\u0131k."); return false; }

    var w = p.getWorld();
    var dlc = "true";

    try { dlc = String(w.getGameRule("doDaylightCycle")); } catch (err) { }

    st.setNumber("kb.on", 1);
    st.setNumber("kb.faz", 1);
    st.setNumber("kb.ft", simdi());
    st.setNumber("kb.t0", simdi());
    st.setString("kb.owner", String(p.getName()));
    st.setNumber("kb.time0", Number(w.getTime()));
    st.setString("kb.dlc0", dlc);
    st.setNumber("kb.rain0", w.isRaining() ? 1 : 0);
    st.setNumber("kb.hasar", 0);
    st.setNumber("kb.etk", 0);
    st.setNumber("kb.rampa", 0);
    st.setNumber("kb.tf", 0);
    st.setNumber("kb.t_dmg", simdi());
    st.setNumber("kb.t_amb", simdi());
    st.setNumber("kb.bitis", 0);

    herkeseBaslik(c, SS + "5" + SS + "l\u2620 S\u0130MB\u0130YOT KUBBE \u2620", SS + "7G\u00fcne\u015f kararÄ±yor... Evren so\u011fuyor",
        SS + "5[Kubbe] " + SS + "fSimbiyot kubbe evreni sarmaya ba\u015flad\u0131! " + SS + "7(" + p.getName() + ")", "minecraft:entity.wither.spawn", 0.6);

    loopBaslat(c);

    return true;
}
```
