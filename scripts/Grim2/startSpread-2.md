# Grim2.js — startSpread() (satır 189)

[← Grim2.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](startSpread.md) · [sonraki](startSpread-3.md)

```javascript
                            tileIdx = tileList.length;
                            tileList.push(String(tile.getData()));
                        }
                    }
                } catch (e2) {}

                var dist = Math.sqrt(d2);
                var tick = Math.floor((dist / RADIUS) * SPREAD_TICKS);
                if (tick < 0) tick = 0;
                if (tick > SPREAD_TICKS) tick = SPREAD_TICKS;

                var b = buckets[tick];
                b.push(x);
                b.push(y);
                b.push(z);
                b.push(idIdx);
                b.push(state.getMeta());
                b.push(tileIdx);
                changed++;
            }
        }
    }

    if (changed <= 0) {
        p.send("\u00a7e[Acil] Degisecek blok bulunamadi. Airler ve zaten ayni bloklar atlandi.");
        return;
    }

    mappet.set(STATE_KEY, "1");
    mappet.set(PHASE_KEY, "spreading");
    mappet.set(PULL_KEY, "0");
    c.setValue("acil_buckets", buckets);
    c.setValue("acil_id_list", idList);
    c.setValue("acil_tile_list", tileList);
    c.setValue("acil_step", 0);
    c.setValue("acil_restore_step", SPREAD_TICKS);
    c.setValue("acil_target_id", spec.id);
    c.setValue("acil_target_meta", spec.meta);
    c.setValue("acil_cx", cx);
    c.setValue("acil_cy", cy);
    c.setValue("acil_cz", cz);
    c.setValue("acil_count", changed);
    c.setValue("acil_hold_ticks", 0);

    world.playSound(SOUND_START, cx, cy + 1, cz, 3.5, 0.65);
    world.playSound("minecraft:block.portal.trigger", cx, cy + 1, cz, 1.8, 0.8);
```
