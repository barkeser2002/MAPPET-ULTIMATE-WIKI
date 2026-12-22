# arcade.js — Tetris (satır 1109)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 11/13 · [önceki](Tetris_modul-10.md) · [sonraki](Tetris_modul-12.md)

```javascript
        if (ev.levelUp) sfx(p, "minecraft:entity.player.levelup", 0.9, 1.0);

        if (ev.over) sfx(p, "minecraft:entity.villager.death", 1.0, 0.9);
    }

    function open(c, p)
    {
        var name = nm(p);
        var hi = hiGet(p, "tt.hi");
        var s = load(name);

        if (!s || s.ph === "over" || s.ph === "menu")
        {
            s = newGame(hi, "menu");
        }
        else
        {
            if (s.ph === "play" || s.ph === "clear") s.pp = s.ph;

            s.ph = "pause";
            s.hi = Math.max(s.hi, hi);
        }

        render(c, p, s);
    }

    function input(c, p, ctx, key, last)
    {
        if (key.length === 0) return;
        if (!ctx.get("dyn")) return;

        var name = nm(p);
        var s = load(name);

        if (!s) return;

        if (key === "menu")
        {
            if (s.ph === "play" || s.ph === "clear") { s.pp = s.ph; s.ph = "pause"; }

            commitHi(p, s);
            save(name, s);
            openGame(c, p, "hub");

            return;
        }

        var ev = {};
        var phBefore = s.ph;
        var playing = (s.ph === "play" && s.pc);
```
