# ezoic_radyasyon.js — runShield() (satır 582)

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](runShield-2.md)

```javascript
                            spawnFx(ww, "largeexplode", epos.x, epos.y, epos.z, 2, 0.1, 0.1, 0.1, 0.0);
                            spawnFx(ww, "endRod",       epos.x, epos.y, epos.z, 10, 0.2, 0.2, 0.2, 0.2);
                            ww.playSound("minecraft:block.glass.break", epos.x, epos.y, epos.z, 1.0, 1.6);
                        } catch (e2) {}
                    }
                }
            }
        }

        // Ambient hum
        if (t % 12 === 0) {
            ww.playSound("minecraft:block.beacon.ambient", cx, cy, cz, 0.8, 1.5);
        }

        t++;
        ctx.scheduleScript(1, shieldLoop);
    }
    c.scheduleScript(1, shieldLoop);
}
```
