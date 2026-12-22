# amasyalimentalhistory.js — mhBagTick() (satır 1028)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](mhBagTick-2.md)

```javascript
                try { c.getWorld().playSound("minecraft:entity.player.levelup", op.getPosition().x, op.getPosition().y, op.getPosition().z, 0.8, 0.6); } catch (e5) {}

                arayuzAc(c);
            }
        }

        c.scheduleScript("mhBagTick", 10);
    }
    catch (err) { hataGoster(c, "bagtick", err); }
}
```
