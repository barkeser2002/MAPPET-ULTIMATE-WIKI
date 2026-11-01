# bariskeser_skills.js — cast_judgement() (satır 2039)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cast_judgement.md)

```javascript
        }
        t++;
        if (t >= DUR) { try { clearAtmosphere(ctx, caster, 30); } catch (eA) {} return; }
        ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}
```
