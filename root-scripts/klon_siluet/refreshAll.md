# klon_siluet.js — refreshAll() (satır 462)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function refreshAll(ctx, st)
{
    for (var i = 0; i < OPTS.length; i++)
    {
        var lbl = ctx.get("v_" + OPTS[i].id);
        if (lbl) lbl.label(optLabel(st, OPTS[i]));
    }

    var pb = ctx.get("part");
    if (pb) pb.label(partLabel(st));

    var mb = ctx.get("mode");
    if (mb) { mb.label(modeLabel(st)); mb.tooltip(modeTip(st)); }

    push(ctx);
}
```
