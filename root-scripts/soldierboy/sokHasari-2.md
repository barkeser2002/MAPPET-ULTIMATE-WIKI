# soldierboy.js — sokHasari() (satır 950)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](sokHasari.md)

```javascript
        try { h.setFire(6 + Math.round(f * 6)); } catch (e7) { }

        // radyasyon zehirlenmesi
        if (rec.radz)
        {
            efektVer(h, "nausea", 300, 0);
            efektVer(h, "hunger", 400, 1);
            efektVer(h, "weakness", 600, 1);
            efektVer(h, "slowness", 160, 1);
            efektVer(h, "mining_fatigue", 400, 1);

            if (rec.lethal) efektVer(h, "wither", 200, 1);
        }

        par(w, "explode", hp.x, hp.y + 1, hp.z, 1, 0, 0, 0, 0.0);
        par(w, "flame", hp.x, hp.y + 1, hp.z, 12, 0.4, 0.6, 0.4, 0.08);

        // BILESIK V yok etme
        if (rec.cv && superMi(h)) bilesikVYak(c, p, h, ayar, sayac);
    }

    rec.cvn = sayac.n;

    if (sayac.n > num(st, "sb_st_cv_say", 0)) st.setNumber("sb_st_cv_say", sayac.n);
}
```
