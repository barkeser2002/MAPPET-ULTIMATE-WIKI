# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 17/31 · [önceki](Chess-16.md) · [sonraki](Chess-18.md)

```javascript
    function soundFor(p, s, r, byAi)
    {
        if (r.over)
        {
            if (s.win !== 0 && s.mode === 1 && s.win !== s.me) sfx(p, "minecraft:entity.villager.death", 1.0, 0.9);
            else sfx(p, "minecraft:entity.player.levelup", 1.0, 1.0);
        }
        else if (r.chk) sfx(p, "minecraft:block.note.pling", 0.8, 1.7);
        else if (r.cap) sfx(p, "minecraft:block.wood.break", 0.8, byAi ? 0.85 : 1.0);
        else sfx(p, "minecraft:block.wood.place", 0.9, byAi ? 0.85 : 1.1);
    }

    function aiToMove(s) { return s.mode === 1 && s.ph === "play" && !s.mnu && s.t !== s.me; }

    function doMove(p, s, m, evt)
    {
        var r = applyMove(s, m);

        commitStats(p, s);
        soundFor(p, s, r, false);

        if (aiToMove(s)) evt.ai = true;
    }

    function finishPromo(p, s, type, evt)
    {
        var pr = s.promo;

        if (!pr) return;

        var cands = legalFrom(s, pr.f);

        for (var i = 0; i < cands.length; i++)
        {
            if (((cands[i] >> 6) & 63) === pr.t && ((cands[i] >> 12) & 7) === type)
            {
                s.promo = null;
                doMove(p, s, cands[i], evt);

                return;
            }
        }
    }

    function cellAction(p, s, sq, evt)
    {
        s.cur = sq;

        if (!humanTurn(s)) return;

        var b = decB(s.b), pc = b[sq];

        if (s.sel >= 0)
        {
            var cands = legalFrom(s, s.sel), hit = [], i;

            for (i = 0; i < cands.length; i++) if (((cands[i] >> 6) & 63) === sq) hit.push(cands[i]);
```
