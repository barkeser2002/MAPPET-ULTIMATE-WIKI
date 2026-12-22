# PolatCiftPortal.js — yakalamaKare() (satır 314)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](yakalamaKare.md)

```javascript
        toz(world, (k === 1) ? CYAN : MOR, px, py, pz);
        par(world, "endRod", px, py, pz, 0, -Math.cos(a), 0, -Math.sin(a), 0.04);   // içe süzülen kıvılcım
    }

    // Ayağın altında daralan halka
    halka(world, "witchMagic", null, pos.x, pos.y + 0.1, pos.z, 4.0 * (1 - p) + 0.4, 12, t * 0.3, false, 0);

    c.scheduleScript(1, function (ctx)
    {
        yakalamaKare(ctx, ad, kimlik, S, t + 1, dunya);
    });
}
```
