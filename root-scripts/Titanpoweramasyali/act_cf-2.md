# Titanpoweramasyali.js — act_cf() (satır 847)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](act_cf.md)

```javascript
        o.komut = k;
        o.runAs = flt(X, "runas", X.cf.runAs ? "1" : "0") === "1";
        o.rol = flt(X, "rol", X.cf.rol);
        o.bekleme = clamp(Math.round(Number(X.v["in"].n_bekleme === undefined ? X.cf.bekleme : X.v["in"].n_bekleme)), 0, 2000);
        jset(st, NS + "cfg", o);

        return res(true, "Ayarlar kaydedildi.");
    }
}
```
