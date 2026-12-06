# doom.js — portalGecir() (satır 2787)

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](portalGecir.md)

```javascript
                var mx = Number(mv.x), mz = Number(mv.z);
                var mn = mx * giris.nx + mz * giris.nz, mr = mx * giris.rx + mz * giris.rz;

                e.setMotion(-mn * cikis.nx - mr * cikis.rx, Number(mv.y), -mn * cikis.nz - mr * cikis.rz);
            }
        }
        catch (e2) { continue; }

        r.bagisik[id] = r.t + CFG.portalBagisik;

        par(w, "portal", q.x, q.y, q.z, 14, 0.3, 0.5, 0.3, 0.3);
        par(w, "portal", yer.x, yer.y + 0.9, yer.z, 14, 0.3, 0.5, 0.3, 0.3);
        ses(w, "entity.endermen.teleport", giris, 0.5, 1.5);
        ses(w, "entity.endermen.teleport", cikis, 0.5, 1.7);
    }
}
```
