# bariskeser_skills.js — eng_cc() (satır 2524)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](eng_cc.md)

```javascript
            if (cf.type === "freeze") e2.setMotion(0, -0.02, 0);
            else e2.setMotion((Math.random() - 0.5) * 0.05, 0.12, (Math.random() - 0.5) * 0.05);
            e2.setFallDistance(0);
            showHead(ww, ep.x, ep.y + e2.getHeight() + 0.3, ep.z, 1.1, 2);
            if (cf.p1) fx(ww, cf.p1, ep.x, ep.y + 1, ep.z, 6, 0.4, 0.6, 0.4, 0.02);
            if (t % 12 === 0) hurt(e2, cf.tick || 3, caster);
        }
        t++;
        if (t >= DUR) { if (cf.type === "freeze") for (var j = 0; j < locked.length; j++) { try { locked[j].unlockPosition(); locked[j].unlockRotation(); } catch (er) {} } return; }
        ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}
```
