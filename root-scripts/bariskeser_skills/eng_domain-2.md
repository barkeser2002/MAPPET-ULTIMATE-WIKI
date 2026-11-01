# bariskeser_skills.js — eng_domain() (satır 2765)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](eng_domain.md)

```javascript
            showHead(ww, ep.x, ep.y + e.getHeight() + 0.4, ep.z, 1.2, 2);
            fx(ww, "enchantmenttable", ep.x, ep.y + 1, ep.z, 10, 0.6, 0.9, 0.6, 1.0);
            if (stp % 10 === 0) hurt(e, cf.dmg || 4, caster);
        }
        t++; ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}
```
