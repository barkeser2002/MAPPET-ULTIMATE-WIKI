# spawnpelerin.js — formSec() (satır 359)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function formSec(c, p, idx)
{
    var st = p.getStates();

    if (!kostumAcik(st) && !kostumCagir(c, p)) return false;

    st.setNumber("lt_form", idx);
    st.setNumber("lt_ftt", Number(p.getWorld().getTotalTime()));
    efektAl(p, "jump_boost");
    efektAl(p, "resistance");

    var w = p.getWorld();
    var pos = p.getPosition();

    // \u015fekil de\u011fi\u015ftirme: simbiyot k\u0131vr\u0131l\u0131p yeniden bi\u00e7imlenir
    for (var i = 0; i < 70; i++)
    {
        var a = rnd(0, Math.PI * 2), r = rnd(0.3, 1.1);

        toz(w, pos.x + Math.cos(a) * r, pos.y + rnd(0, 2.2), pos.z + Math.sin(a) * r, i % 4 === 0 ? YESIL : (i % 2 ? KIRMIZI : KARA));
    }

    par(w, "smoke", pos.x, pos.y + 1, pos.z, 16, 0.5, 0.8, 0.5, 0.05);
    ses(w, "minecraft:entity.wither.ambient", pos.x, pos.y, pos.z, 0.6, 1.5);
    ses(w, "minecraft:block.slime.place", pos.x, pos.y, pos.z, 0.9, 0.6);
    mesaj(p, "Form: " + SS + "c" + FORM[idx].ad + SS + "7  (" + AYAR.maliyet[idx] + " nekroplazma)");
    loopBaslat(c, p);

    return true;
}
```
