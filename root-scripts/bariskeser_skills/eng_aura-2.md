# bariskeser_skills.js — eng_aura() (satır 2405)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](eng_aura.md)

```javascript
        for (var i = 0; i < es.length; i++) { hurt(es[i], cf.dmg || 4, pl); var ep = es[i].getPosition(); es[i].addMotion((ep.x - po.x) * 0.1, 0.12, (ep.z - po.z) * 0.1); }
        t++; ctx.scheduleScript(cf.step || 2, loop);
    }
    c.scheduleScript(1, loop);
}
```
