# Hector_Tudors.js — eng_summon() (satır 2435)

[← Hector_Tudors.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](eng_summon.md)

```javascript
                if (cf.useAvatar) showAvatar(ww, hx, hy, hz, yaw, 2); else showHead(ww, hx, hy, hz, cf.scale || 1.4, 2);
                fx(ww, "portal", hx, hy + (cf.useAvatar ? 1 : 0), hz, 4, 0.1, 0.1, 0.1, 0.03);
                t++; ctx.scheduleScript(1, fly);
            }
            c.scheduleScript(idx * 2 + 1, fly);
        })(m);
    }
}
```
