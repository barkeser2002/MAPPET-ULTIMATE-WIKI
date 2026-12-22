# ceo_poster.js — openKasa() (satır 223)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](openKasa-2.md)

```javascript
        if (k >= 1)
        {
            var lbl = uc.get("durum");
            if (lbl) lbl.label(kazanan.ad + " §fKAZANDIN!");
            uc.sendToPlayer();
            odulVer(ctx, pl, kazanan, sid);
            return;
        }

        uc.sendToPlayer();
        ctx.scheduleScript(1, tick);
    }

    c.scheduleScript(1, tick);
}
```
