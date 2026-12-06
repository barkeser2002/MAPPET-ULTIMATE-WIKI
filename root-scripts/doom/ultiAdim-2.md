# doom.js — ultiAdim() (satır 3250)

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](ultiAdim.md)

```javascript
        }

        if (gecen === 20) ses(w, "block.anvil.land", m, 0.7, 1.6);
        if (gecen === 40) ses(w, "entity.elder_guardian.curse", m, 0.8, 0.8);
        if (gecen === 64) ses(w, "entity.enderdragon.growl", m, 0.8, 0.7);

        return;
    }

    // 3) Hukum iner
    var tepe = nokta(k.x, k.y + 16, k.z);

    cizgi(w, RENK.beyaz, tepe, k, 0.35, 48);
    cizgi(w, RENK.yesil, nokta(tepe.x + 0.3, tepe.y, tepe.z), nokta(k.x + 0.3, k.y, k.z), 0.7, 24);
    cizgi(w, RENK.yesil, nokta(tepe.x - 0.3, tepe.y, tepe.z), nokta(k.x - 0.3, k.y, k.z), 0.7, 24);

    for (var h = 0; h < 4; h++) cember(w, RENK.acik, nokta(k.x, k.y + 1 + h * 3, k.z), YATAY_U, YATAY_V, 1.2 + h * 0.4, 12, h);

    for (var j = 0; j < r.botlar.length; j++)
    {
        try { cizgi(w, RENK.turkuaz, govde(r.botlar[j].e), m, 0.5, 24); } catch (e2) {}
    }

    patlamaFx(w, m, CFG.ultiAlan, RENK.yesil);
    par(w, "hugeexplosion", m.x, m.y, m.z, 3, 1, 1, 1, 0);
    ses(w, "entity.lightning.thunder", m, 2.0, 0.7);
    ses(w, "entity.generic.explode", m, 1.5, 0.6);

    var ana = U.e;
    var L = cevre(p, r, w, m, CFG.ultiAlan);

    ultiBitir(r);
    vur(p, r, ana, CFG.ultiHasar, true);

    for (var d = 0; d < L.length; d++)
    {
        var e = L[d].e;
        var ayni = false;

        try { ayni = e.isSame(ana); } catch (e3) { ayni = false; }

        if (!ayni) vur(p, r, e, CFG.ultiAlanHasar * (1 - 0.5 * L[d].u / CFG.ultiAlan), true);

        it(e, m, 1.0, 0.5);
    }
}
```
