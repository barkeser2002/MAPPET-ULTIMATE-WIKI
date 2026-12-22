# zamantasi.js — doLoop() (satır 1186)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  DORMAMMU DÖNGÜSÜ
// ---------------------------------------------------------------------
function doLoop(c, s, st)
{
    var e = getTarget(c, s, st);

    if (e === null) return "Hedef yok. Listeden seç ya da hedefe bakarak paneli aç.";

    var cost = 35 + st.lc * 3;

    if (!spend(st, cost)) return noEnergy(cost, st);

    for (var i = 0; i < loops.length; i++) if (loops[i].name === e.getName() && loops[i].owner === s.getName()) return e.getName() + " zaten döngüde.";

    var p = e.getPosition();
    var period = st.lp * 20;

    loops.push({ owner: s.getName(), name: e.getName(), player: e.isPlayer(), e: e, x: p.x, y: p.y, z: p.z, dim: e.getDimension(),
        hp0: e.getHp(), period: period, count: 0, max: st.lc, next: gt + period });

    clockFx(s, p.x, p.y, p.z, 2.0, 0, true);
    burst(e, p.x, p.y + 1.0, p.z, 1.2, 20);
    ps(s, "entity.elder_guardian.curse", p.x, p.y, p.z, 0.7, 1.5);

    if (e.isPlayer()) title(e, "ZAMAN DÖNGÜSÜ", "Dormammu, bir anlaşma yapmaya geldim.", "green");

    return "Dormammu döngüsü: " + e.getName() + " (" + st.lp + " sn x " + st.lc + " tekrar).";
}
```
