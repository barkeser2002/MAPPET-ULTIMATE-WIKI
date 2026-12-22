# teknolojiamasyali.js — doGlitch() (satır 1000)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function doGlitch(c, s, st)
{
    var e = getTarget(c, s, st);

    if (e === null) return "Hedef yok. Listeden seç ya da hedefe bakarak paneli aç.";
    if (!spend(st, 15)) return noEnergy(15, st);

    var dur = st.emd * 20;

    glitches.push({ kind: "glitch", owner: s.getName(), name: e.getName(), player: e.isPlayer(), e: e, until: gt + dur, t: 0 });

    e.executeCommand("effect @s nausea " + (st.emd + 1) + " 0 true");

    if (e.isPlayer())
    {
        e.send("\u00a73[SİSTEM] \u00a7cCihazına yetkisiz erişim algılandı.");
        title(e, "ELEKTRONİK PARAZİT", "Sistemlerin bozuluyor...", "aqua");
    }

    var p = e.getPosition();

    burst(e, p.x, p.y + 1.0, p.z, 0.9, 14);

    return "Elektronik parazit: " + e.getName() + " (" + st.emd + " sn).";
}
```
