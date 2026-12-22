# amasyalimentalhistory.js — mhSinema() (satır 2673)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](mhSinema.md)

```javascript
            for (var q = 0; q < ps.length; q++)
            {
                if (lc(ps[q].getName()) === lc(p.getName())) continue;
                if (Number(ps[q].getDimension()) !== Number(p.getDimension()) || mesafe(p, ps[q]) > 12) continue;

                try { ps[q].send("§5[Hafıza Ekranı] " + satir + " §f" + kisalt(yazi2, 100)); } catch (e3) {}
            }
        }

        st.setNumber("mh_sin_i", i + 1);
        c.scheduleScript("mhSinema", Math.max(20, Math.round(AYAR.sinemaSn * 20)));
    }
    catch (err) { hataGoster(c, "sinema", err); }
}
```
