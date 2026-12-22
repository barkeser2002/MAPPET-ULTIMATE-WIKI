# evren.js — mapInteract() (satır 1704)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// harita üstü etkileşimler: ekran yenilenmez, katmanlar güncellenir
function mapInteract(c, p, ctx, nav, id)
{
    var parts = id.split(":");
    var W = CFG.MAP_W, H = CFG.MAP_H;

    if (parts[0] === "tile")
    {
        nav.sel = Number(parts[1]);
        redrawMap(c, p, ctx, nav, { sel: 1, pan: 1 });
    }
    else if (parts[0] === "k")
    {
        var cur = nav.sel < 0 ? Math.floor(H / 2) * W + Math.floor(W / 2) : nav.sel;
        var x = cur % W, y = Math.floor(cur / W);

        if (parts[1] === "left") x = Math.max(0, x - 1);
        else if (parts[1] === "right") x = Math.min(W - 1, x + 1);
        else if (parts[1] === "up") y = Math.max(0, y - 1);
        else y = Math.min(H - 1, y + 1);

        nav.sel = y * W + x;
        redrawMap(c, p, ctx, nav, { sel: 1, pan: 1 });
    }
    else if (parts[0] === "f")
    {
        nav.fr = Number(parts[1]);
        redrawMap(c, p, ctx, nav, { pan: 1 });
    }
    else if (parts[0] === "a")
    {
        var acts = provActions(c, p, nav);
        var act = acts[Number(parts[1])];

        if (!act || act.k === "x") return;

        if (!act.ok)
        {
            toast(nav, act.tip || "\u015eu an yap\u0131lamaz.", TH.orange);
            redrawMap(c, p, ctx, nav, { strip: 1 });

            return;
        }

        var r = doAction(c, p, nav, act);

        toast(nav, r.msg, r.ok ? TH.green : TH.red);
        sfx(p, r.ok ? "minecraft:block.note.pling" : "minecraft:block.note.bass", 0.7, r.ok ? 1.4 : 0.8);
        redrawMap(c, p, ctx, nav);
    }
}
```
