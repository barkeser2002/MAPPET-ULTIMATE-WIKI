# ezoic_viltrumite.js — toggleAntiKB() (satır 152)

[← ezoic_viltrumite.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](toggleAntiKB.md)

```javascript
            if (cancelTicks === 5) {
                var ppos = pp.getPosition();
                spawnFx(ctx.getWorld(), "lava", ppos.x, ppos.y + 1, ppos.z, 3, 0.2, 0.2, 0.2, 0);
                ctx.getWorld().playSound("minecraft:block.anvil.land", ppos.x, ppos.y, ppos.z, 0.5, 1.8);
            }
            cancelTicks--;
        }

        ctx.scheduleScript(1, kbLoop);
    }
    c.scheduleScript(1, kbLoop);
}
```
