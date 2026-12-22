# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 28/31 · [önceki](Chess-27.md) · [sonraki](Chess-29.md)

```javascript
    // sadece degisen karelerle arayuzu guncelle
    function sync(ctx, s, prevB)
    {
        for (var i = 0; i < 64; i++)
        {
            if (prevB.charAt(i) !== s.b.charAt(i))
            {
                var comp = ctx.get("p" + i);

                if (comp) drawSq(comp, s, i);
            }
        }

        drawHl(ctx.get("hl"), s);
        drawTop(ctx.get("top"), s);
        drawHud(ctx.get("hud"), s);
        drawOvl(ctx.get("ovl"), s);
    }

    function open(c, p)
    {
        var name = nm(p);
        var s = load(name);

        if (!s || !s.b) s = newState(null);
        else if (s.ph === "over" && !s.mnu) { s.mnu = true; s.fresh = true; s.msel = (s.pm || 1) - 1; }

        render(c, p, s);

        if (s.think && s.ph === "play") scheduleAi(c, p);
    }

    function menuActivate(p, s, row, x, evt)
    {
        var L = menuLayout(s), id = L.rows[row];

        if (id === "cont") { s.mnu = false; }
        else if (id === "lv")
        {
            var d = (x !== undefined && x < L.x0 + L.w / 2) ? -1 : 1;

            s.lv = clamp(s.lv + d, 1, 3);
        }
        else
        {
            if (id === "m1") begin(s, 1, 1);
            else if (id === "m2") begin(s, 1, -1);
            else begin(s, 2, 1);

            evt.full = true;

            if (aiToMove(s)) evt.ai = true;
        }
    }

    function onKey(p, s, key, evt)
    {
        var d;

        if (s.mnu)
        {
            var L = menuLayout(s);

            if (key === "d1" || key === "d2" || key === "d3")
            {
                var which = { d1: "m1", d2: "m2", d3: "m3" }[key];
```
