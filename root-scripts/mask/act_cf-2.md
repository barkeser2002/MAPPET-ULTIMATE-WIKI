# mask.js — act_cf() (satır 1271)

[← mask.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](act_cf.md)

```javascript
    if (a[1] === "save")
    {
        o.hideMode = flt(X, "hm", cf.hideMode);
        o.level = parseInt(flt(X, "lv", String(cf.level)), 10);
        o.range = clamp(Math.round(Number(X.v["in"].n_srange === undefined ? cf.range : X.v["in"].n_srange)), 10, 120);
        o.cone = clamp(Math.round(Number(X.v["in"].n_scone === undefined ? cf.cone : X.v["in"].n_scone)), 40, 180);
        o.stun = clamp(Math.round(Number(X.v["in"].n_sstun === undefined ? cf.stun : X.v["in"].n_sstun)), 5, 60);
        o.cd = clamp(Math.round(Number(X.v["in"].n_scd === undefined ? cf.cd : X.v["in"].n_scd)), 10, 600);
        jset(st, NS + "cfg", o);

        return res(true, "Ayarlar kaydedildi.");
    }
}
```
