# ezoic_fly.js — main() (satır 115)

[← ezoic_fly.js](index.md) · [← Master](../../wiki.md)

Parça 4/9 · [önceki](main-3.md) · [sonraki](main-5.md)

```javascript
                // --- HIZLI UÇUŞ ---
                if (lastState !== 2) {
                    // Yeni hızlı uçuş durumuna geçtik
                    pp.executeCommand("mp event trigger @s ezoicfly2");
                    lastState = 2;
                    hoverCmdSent = false;

                    ww.playSound("minecraft:entity.firework.launch", cx, cy, cz, 2.0, 1.2);
                    ww.playSound("minecraft:entity.enderdragon.flap", cx, cy, cz, 1.5, 0.8);
                }

                // Hızlı uçuş partikül izi — sonik boom efekti
                var look = pp.getLook();

                // Arkada kalan iz
                for (var trail = 0; trail < 3; trail++) {
                    var tOff = trail * 0.3;
                    var tx = cx - look.x * tOff;
                    var ty = cy + 1 - look.y * tOff;
                    var tz = cz - look.z * tOff;
                    spawnFx(ww, "fireworksSpark", tx, ty, tz, 3, 0.15, 0.15, 0.15, 0.02);
                    spawnFx(ww, "cloud",          tx, ty, tz, 2, 0.2, 0.2, 0.2, 0);
                }

                // Ana gövde etrafında dönen parçacıklar
                if (t % 2 === 0) {
                    var sAngle = t * 0.4;
                    for (var s = 0; s < 3; s++) {
                        var sOff = s * (Math.PI * 2 / 3);
                        var sr = 0.6;
                        var sx = cx + Math.cos(sAngle + sOff) * sr;
                        var sz = cz + Math.sin(sAngle + sOff) * sr;
                        spawnFx(ww, "endRod", sx, cy + 0.5, sz, 1, 0, 0, 0, 0);
                    }
                }

                // Sonic boom sesi (arada bir)
```
