# athenaarena.js — fighterOf() (satır 254)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
// Karakter / efsane verisinden savas istatistikleri
function fighterOf(st, uid, name)
{
    var pf = jget(st, ATH + "pf." + uid, null);
    var lv = pf ? levelOf(pf.pts) : 1;
    var lg = (pf && pf.lg) ? jget(st, ATH + "lg." + pf.lg, null) : null;
    var tier = lg ? lg.tier : 2;
    var f = {
        uid: uid, n: String(name), cn: (pf && pf.cn) ? pf.cn : String(name),
        lg: lg ? lg.n : "Efsanesiz", lv: lv, tier: tier, fac: pf ? pf.fac : 0,
        mhp: 80 + tier * 12 + lv * 4,
        atk: 8 + tier * 3 + lv,
        def: 4 + tier * 2 + Math.floor(lv / 2),
        spd: 4 + tier + Math.floor(lv / 3)
    };

    f.hp = f.mhp;
    f.en = 60;
    f.sp = 0;
    f.df = 0;
    f.fo = 0;

    return f;
}
```
