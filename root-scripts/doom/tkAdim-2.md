# doom.js — tkAdim() (satır 3158)

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](tkAdim.md)

```javascript
            e.setPosition(m.x + s.x * ca + u.x * sa, m.y + s.y * ca + u.y * sa - boy(e) * 0.5, m.z + s.z * ca + u.z * sa);
            e.setMotion(0, 0, 0);
            e.setFallDistance(0);
        }
        catch (e4) {}
    }

    if (r.t % 3 === 0)
    {
        buyuCemberi(w, m, s, u, halka + 0.9, r.t * 0.06, 0.6);
        cizgi(w, RENK.acik, elKonum(p, 0), m, 0.9, 12);
    }

    if (r.t % 30 === 0 && !donguVar(r, "tk_dongu")) ses(w, "block.portal.ambient", m, 0.35, 1.8);
}
```
