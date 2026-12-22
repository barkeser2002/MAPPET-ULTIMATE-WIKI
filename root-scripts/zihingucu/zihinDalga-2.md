# zihingucu.js — zihinDalga() (satır 1132)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](zihinDalga.md)

```javascript
            part(w, T.dust, pos.x + Math.cos(a) * ring * 1.2, pos.y + 1.0, pos.z + Math.sin(a) * ring * 1.2, 0.8, 0.3, 1.0);
        }
    }

    snd(w, "minecraft:entity.generic.explode", pos.x, pos.y, pos.z, 0.4, 1.8);
    snd(w, "minecraft:entity.wither.spawn", pos.x, pos.y, pos.z, 0.2, 2.0);

    p.sendTitle("\u00a7dZ\u0130H\u0130N PATLAMASI");
    p.sendSubtitle("\u00a77" + cut + " ba\u011flant\u0131 kopar\u0131ld\u0131");

    return true;
}
```
