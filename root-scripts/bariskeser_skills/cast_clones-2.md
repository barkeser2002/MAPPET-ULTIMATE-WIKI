# bariskeser_skills.js — cast_clones() (satır 1147)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cast_clones.md)

```javascript
                    if (d2 < 1.8) { hurt(best, 14, caster); boom(ww, hx, hy + 1, hz, 2.0); return; }
                }
                showAvatar(ww, hx, hy, hz, yaw, 2);
                fx(ww, "portal", hx, hy + 1, hz, 5, 0.1, 0.1, 0.1, 0.03);
                t++; ctx.scheduleScript(1, fly);
            }
            c.scheduleScript(idx * 2 + 1, fly);
        })(m);
    }
}
```
