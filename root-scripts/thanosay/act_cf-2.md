# thanosay.js — act_cf() (satır 1256)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](act_cf.md)

```javascript
    if (a[1] === "save")
    {
        o.boyut = clamp(numIn(X, "n_boyut", cf.boyut), 2, 8);
        o.tutmaSn = clamp(numIn(X, "n_tutma", cf.tutmaSn), 5, 60);
        o.cekme = clamp(numIn(X, "n_cekme", cf.cekme), 20, 200);
        o.hiz = clamp(numIn(X, "n_hiz", Math.round(cf.hiz)), 1, 6);
        o.yon = clamp(numIn(X, "n_yon", Math.round(cf.yon * 100)), 0, 50) / 100;
        o.patlama = clamp(numIn(X, "n_patlama", cf.patlama), 0, 15);
        o.brad = clamp(numIn(X, "n_brad", cf.brad), 4, 30);
        o.hasar = clamp(numIn(X, "n_hasar", cf.hasar), 0, 2000);
        o.menzil = clamp(numIn(X, "n_menzil", cf.menzil), 30, 300);
        o.cd = clamp(numIn(X, "n_cd", cf.cd), 0, 120);
        o.arazi = flt(X, "arazi", cf.arazi ? "1" : "0") === "1";
        o.oyuncular = flt(X, "oyun", cf.oyuncular ? "1" : "0") === "1";
        o.kalite = parseInt(flt(X, "kal", String(cf.kalite)), 10);
        jset(st, NS + "cfg", o);

        return res(true, "Ayarlar kaydedildi.");
    }
}
```
