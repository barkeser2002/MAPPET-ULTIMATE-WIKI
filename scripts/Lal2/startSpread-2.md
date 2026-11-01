# Lal2.js — startSpread() (satır 189)

[← Lal2.js](index.md) · [← Master](../../wiki.md)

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
        p.send("\u00a7e[Kapla] Degisecek blok bulunamadi. Airler ve zaten ayni bloklar atlandi.");
        return;
    }

    mappet.set(STATE_KEY, "1");
    mappet.set(PHASE_KEY, "spreading");
    mappet.set(PULL_KEY, "0");
    c.setValue("kapla_buckets", buckets);
    c.setValue("kapla_id_list", idList);
    c.setValue("kapla_tile_list", tileList);
    c.setValue("kapla_step", 0);
    c.setValue("kapla_restore_step", SPREAD_TICKS);
    c.setValue("kapla_target_id", spec.id);
    c.setValue("kapla_target_meta", spec.meta);
    c.setValue("kapla_cx", cx);
    c.setValue("kapla_cy", cy);
    c.setValue("kapla_cz", cz);
    c.setValue("kapla_count", changed);
    c.setValue("kapla_hold_ticks", 0);

    world.playSound(SOUND_START, cx, cy + 1, cz, 3.5, 0.65);
    world.playSound("minecraft:block.portal.trigger", cx, cy + 1, cz, 1.8, 0.8);
```
