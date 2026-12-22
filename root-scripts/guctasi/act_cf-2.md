# guctasi.js — act_cf() (satır 1586)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](act_cf.md)

```javascript
    if (a[1] === "save")
    {
        o.enerji = flt(X, "enerji", cf.enerji ? "1" : "0") === "1";
        o.arazi = flt(X, "arazi", cf.arazi ? "1" : "0") === "1";
        o.oyuncular = flt(X, "oyun", cf.oyuncular ? "1" : "0") === "1";
        o.maxEn = clamp(numIn(X, "n_maxEn", cf.maxEn), 50, 500);
        o.regen = clamp(numIn(X, "n_regen", cf.regen), 1, 20);
        o.dmgX = clamp(numIn(X, "n_dmgX", cf.dmgX), 25, 400);
        o.menzil = clamp(numIn(X, "n_menzil", cf.menzil), 20, 120);
        jset(st, NS + "cfg", o);

        return res(true, "Ayarlar kaydedildi.");
    }
}
```
