# amasyalienerjiisini.js — kalkanAdim() (satır 875)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](kalkanAdim.md)

```javascript
        var ep = en.getPosition();
        var dx = ep.x - cx, dy = ep.y - cy, dz = ep.z - cz;
        var d = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (!living)
        {
            var id = "";

            try { id = lc(en.getEntityId()); } catch (e5) { }

            if (PROJ.test(id) && d <= R + 0.8)
            {
                try { en.remove(); } catch (e6) { }

                havuz -= AYAR.kalkanMermiBedeli;
                kalkanVurus(w, p, ep.x, ep.y, ep.z, 0.3, ayar);
            }
        }
        else if (ayar.push && d < R && !(en.isPlayer() && AYAR.korumali.indexOf(lc(en.getName())) >= 0))
        {
            // yakla\u015fanlar\u0131 nazik\u00e7e it
            var l = Math.sqrt(dx * dx + dz * dz) || 1;

            try { en.addMotion(dx / l * 0.28, 0.06, dz / l * 0.28); } catch (e7) { }
        }
    }

    // kalkan k\u00fcresi
    kureGorseli(w, cx, cy, cz, R, ayar, havuz, tt);

    st.setNumber("eb_sp", Math.max(0, havuz));
    st.setNumber("eb_e", Math.max(0, e));

    if (havuz <= 0) { kalkanKir(c, p); return; }

    if (e <= 0)
    {
        st.setNumber("eb_e", 0);
        kalkanKapat(c, p, "Enerji bitti, kalkan kapand\u0131!");
    }
}
```
