# test.js — yenidenAc() (satır 2247)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function yenidenAc(c, p) {
    var ad = pName(p);
    try { p.closeUI(); } catch (e) {}
    try {
        c.scheduleScript(1, function (ctx) {
            try {
                var pl = ctx.getServer().getPlayer(ad);
                if (pl) uiAc(ctx, pl);
            } catch (e2) {}
        });
    } catch (e3) {}
}
```
