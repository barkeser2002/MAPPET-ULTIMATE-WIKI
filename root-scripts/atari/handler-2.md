# atari.js — handler() (satır 670)

[← atari.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](handler.md)

```javascript
    if (fresh) drawBricks(ctx.get("bricks"), s);

    if (fresh || s.ph !== phBefore)
    {
        drawOvl(ctx.get("ovl"), s);
        drawHud(ctx.get("hud"), s);
    }

    ensureLoop(c, p, s);
}
```
