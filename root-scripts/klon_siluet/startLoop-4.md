# klon_siluet.js — startLoop() (satır 549)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](startLoop-3.md)

```javascript
                    w.displayMorph(ghost, lf, gx, gy, gz, yaw, pit, range, null);

                    if (part !== "") fx(w, part, gx, gy + 1.0, gz, PARTICLE_N, 0.14, 0.30, 0.14, 0.01);
                }
            }
        }

        // --- ayar modu: action bar'da olcum ---
        if (debug && tick % 4 === 0)
        {
            try
            {
                pl.sendActionBar(
                    "§7hiz §f" + speed.toFixed(2) +
                    " §8| §7tavan §f" + hi.toFixed(2) +
                    " §8| §7esik §f" + minSpeed.toFixed(2) +
                    " §8| §7sprint " + (sprintB ? "§a✔" : "§8✘") +
                    " §8| §7siluet §f" + count);
            }
            catch (e) {}
        }

        prevX = cp.x; prevY = cp.y; prevZ = cp.z;
        ctx.scheduleScript(1, loop);
    }

    c.scheduleScript(1, loop);
}
```
