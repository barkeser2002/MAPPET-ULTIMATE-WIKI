# sonsuzlukeldiveni.js — tozlasma() (satır 822)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](tozlasma.md)

```javascript
            kulGorseli(e, prm * 0.8);

            if (prm >= 1)
            {
                m.st = 2;

                var mp = e.getPosition();

                par(e.getWorld(), "smoke", mp.x, mp.y + 0.6, mp.z, 14, 0.4, 0.5, 0.4, 0.04);

                try { e.remove(); } catch (e5) { }
            }
        }
    }
}
```
