# npc.js — explodeGuards() (satır 292)

[← npc.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](explodeGuards.md)

```javascript
                if (te) nbt = te.getData().stringify();
            }

            saved[key] = { x: bx, y: by, z: bz, id: id, meta: bs.getMeta(), nbt: nbt };
            world.setBlock(air, bx, by, bz);
        }

        g.remove(); // patlayan koruma yok olur
    }

    // RESTORE_TICKS (30 sn) sonra blokları geri getir
    c.scheduleScript(RESTORE_TICKS, function (ctx)
    {
        var w = ctx.getWorld();
        for (var key in saved)
        {
            var b = saved[key];
            var bstate = mappet.createBlockState(b.id, b.meta);

            if (b.nbt)
            {
                // tile-entity'yi NBT'siyle (içeriğiyle) geri koy
                w.setTileEntity(b.x, b.y, b.z, bstate, mappet.createCompound(b.nbt));
            }
            else
            {
                w.setBlock(bstate, b.x, b.y, b.z);
            }
        }
    });

    return booms;
}
```
