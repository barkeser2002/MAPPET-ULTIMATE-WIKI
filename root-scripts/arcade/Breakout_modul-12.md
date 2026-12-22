# arcade.js — Breakout (satır 399)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 12/13 · [önceki](Breakout_modul-11.md) · [sonraki](Breakout_modul-13.md)

```javascript
        if (fresh) drawBricks(ctx.get("bricks"), s);

        if (fresh || s.ph !== phBefore)
        {
            drawOvl(ctx.get("ovl"), s);
            drawHud(ctx.get("hud"), s);
        }

        if (s.ph === "ready" || s.ph === "play") Loop.ensure(c, p, "br", 1);
    }

    // true -> dongu devam eder
    function tick(c, p, ctx)
    {
        var name = nm(p);
        var s = load(name);

        if (!s) return false;

        var dyn = ctx ? ctx.get("dyn") : null;

        // ekran kapandiysa oyunu duraklat
        if (!ctx || ctx.isClosed() || !dyn)
        {
            if (s.ph === "play" || s.ph === "ready") { s.pp = s.ph; s.ph = "pause"; }

            commitHi(p, s);
            save(name, s);

            return false;
        }

        if (s.ph !== "ready" && s.ph !== "play") return false;

        var ev = {};

        advance(s, ev);

        if (ev.paddle) sfx(p, "minecraft:block.note.hat", 0.8, 1.0);

        if (ev.brick !== undefined) sfx(p, "minecraft:block.note.pling", 0.7, 0.7 + (ROWS - 1 - ev.brick) * 0.25);
        else if (ev.armor) sfx(p, "minecraft:block.anvil.hit", 0.35, 1.8);
        else if (ev.wall) sfx(p, "minecraft:block.note.basedrum", 0.5, 1.6);

        if (ev.power) sfx(p, "minecraft:entity.experience_orb.pickup", 0.8, 1.2);

        var ovl = false;

        if (ev.lost)
        {
            s.li--;
            s.cb = 0;
            s.pv = 0;
            s.sp = baseSpeed(s.lv);
            s.we = 0;
            s.se = 0;
            s.pu = [];
            s.fl = 8;
            ev.hud = true;
            ovl = true;
```
