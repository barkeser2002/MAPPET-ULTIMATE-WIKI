# amasyalilokasyon.js — yapistir() (satır 324)

[← amasyalilokasyon.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](yapistir.md)

```javascript
            if (world.hasTileEntity(tx, ty, tz))
            {
                world.getTileEntity(tx, ty, tz).setData(data);
            }
            else
            {
                world.setTileEntity(tx, ty, tz, world.getBlock(tx, ty, tz), data);
            }
            ok++;
        }
        catch (e2) { }
    }

    msg(p, S + "aYap\u0131\u015ft\u0131r\u0131ld\u0131! " + S + "f" + clip.w + "x" + clip.h + "x" + clip.d + " blok, "
        + ok + "/" + clip.tiles.length + " konteyner i\u00e7eri\u011fiyle.");
}
```
