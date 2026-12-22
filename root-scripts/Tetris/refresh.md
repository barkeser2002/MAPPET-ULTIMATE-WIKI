# Tetris.js — refresh() (satır 756)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
// katmanlari duruma gore guncelle; degisen varsa true doner
function refresh(ctx, s, ev, ovl)
{
    var any = false;

    if (ev.board) { drawBoard(ctx.get("board"), s); any = true; }
    if (ev.side) { drawSide(ctx.get("side"), s); any = true; }
    if (ev.hud) { drawHud(ctx.get("hud"), s); any = true; }
    if (ovl) { drawOvl(ctx.get("ovl"), s); any = true; }

    drawDyn(ctx.get("dyn"), s);

    return any || true;
}
```
