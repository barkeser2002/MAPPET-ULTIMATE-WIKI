# sentry_madde.js — main() (satır 1)

[← sentry_madde.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](main.md)

```javascript
        if (last != null && hit != null)
        {
            tx = last.x; ty = last.y; tz = last.z;
        }
        else
        {
            tx = Math.floor(ex + dx * 6);
            ty = Math.floor(ey + dy * 6);
            tz = Math.floor(ez + dz * 6);
        }

        var st = mappet.createBlockState(s.getString("sentry_id"), s.getNumber("sentry_meta"));
        w.setBlock(st, tx, ty, tz);
        s.setNumber("sentry_hold", 0);
    }
}
```
