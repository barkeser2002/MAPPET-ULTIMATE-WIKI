# bariskeser_skills.js — cast_supernova() (satır 1466)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cast_supernova.md)

```javascript
                            var d = dist3(cx, cy, cz, ep.x, ep.y + 0.9, ep.z);
                            if (Math.abs(d - R) < 2.0) {
                                hurt(es[i], 9, p);
                                var dx = ep.x - cx, dz = ep.z - cz, dd = Math.sqrt(dx * dx + dz * dz) || 0.01;
                                es[i].addMotion((dx / dd) * 1.4, 0.5, (dz / dd) * 1.4);
                                es[i].setFallDistance(0);
                            }
                        }
                    });
                })(ring);
            }
            return;
        }
        var prog = t / CH, rad = 6 * (1 - prog);
        for (var k = 0; k < 10; k++) {
            var aa = t * 0.4 + (k / 10) * Math.PI * 2;
            showHead(ww, cx + Math.cos(aa) * rad, cy + Math.sin(t * 0.2 + k) * rad * 0.5, cz + Math.sin(aa) * rad, 1.0, 2);
        }
        showHead(ww, cx, cy, cz, 1 + prog * 4, 2);
        fx(ww, "endRod", cx, cy, cz, 10, 0.5, 0.5, 0.5, 0.02);
        if (t % 4 === 0) ww.playSound("minecraft:block.portal.ambient", cx, cy, cz, 1.5, 0.5 + prog * 1.5);
        t++; ctx.scheduleScript(1, charge);
    }
    c.scheduleScript(1, charge);
}
```
