# dovus.js — dovusBaslat() (satır 976)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](dovusBaslat-2.md) · [sonraki](dovusBaslat-4.md)

```javascript
            // Uygula
            var sk = (S.shake.bit > t0) ? S.shake.amp : 0;
            for (k = 0; k < 2; k++) {
                var Fk = S[ids[k]], d = fr[ids[k]];
                if (!d) continue;
                var pl = Fk.p;
                var jx = sk ? rnd(-sk, sk) * 0.05 : 0, jz = sk ? rnd(-sk, sk) * 0.05 : 0;
                try { pl.setPosition(d.x + jx, d.y, d.z + jz); } catch (e1) {}
                try { if (typeof pl.setVelocity === "function") pl.setVelocity(0, 0, 0); } catch (e2) {}
                try { pl.setFallDistance(0); } catch (e5) {}
                var yaw = d.yaw + (sk ? rnd(-sk, sk) * 2.2 : 0);
                var pit = (d.r.pose === "knockdown" || d.r.pose === "knockout") ? 10 : 6;
                pit += sk ? rnd(-sk, sk) * 1.6 : 0;
                try { pl.setRotations(pit, yaw, yaw); } catch (e3) { try { pl.setRotation(yaw, pit); } catch (e4) {} }
                Fk.pos = { x: d.x, y: d.y, z: d.z };
                var rad = d.yaw * Math.PI / 180;
                Fk.fwd = { x: -Math.sin(rad), z: Math.cos(rad) };
                Fk.yatik = (d.r.P.arx < -45 && d.r.P.ay < -7);
                if (Fk.baz) morphUygula(pl, nbtUret(Fk.baz, d.r.P));
            }

            // Olaylar
            var q;
            for (q = 0; q < EVENTS.length; q++) if (EVENTS[q].t === t0) { try { EVENTS[q].f(S, ctx); } catch (ee) { hata("ev" + EVENTS[q].t + ": " + ee); } }
            for (q = 0; q < WINDOWS.length; q++) if (t0 >= WINDOWS[q].a && t0 <= WINDOWS[q].b) { try { WINDOWS[q].f(S, ctx, t0); } catch (ew) { hata("pen" + WINDOWS[q].a + ": " + ew); } }
```
