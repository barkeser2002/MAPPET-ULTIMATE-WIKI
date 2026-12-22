# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 31/31 · [önceki](Chess-30.md)

```javascript
            onClick(p, s, x, y, btn, evt);
        }
        else return;

        if (evt.ai) s.think = true;

        if (evt.full)
        {
            render(c, p, s);

            if (s.think) scheduleAi(c, p);

            return;
        }

        save(name, s);
        sync(ctx, s, prevB);

        if (evt.ai) scheduleAi(c, p);
    }

    function aiMove(c, p)
    {
        var name = nm(p), s = load(name);

        if (!s || !s.think || s.ph !== "play" || s.mnu) { if (s && s.think) { s.think = false; save(name, s); } return; }

        var prevB = s.b;
        var m = chooseMove(s);

        s.think = false;

        if (m >= 0)
        {
            var r = applyMove(s, m);

            commitStats(p, s);

            if (curGame(p) === "ch") soundFor(p, s, r, true);
        }

        save(name, s);

        var ctx = p.getUIContext();

        if (ctx && !ctx.isClosed() && curGame(p) === "ch" && ctx.get("hud"))
        {
            sync(ctx, s, prevB);
            ctx.sendToPlayer();
        }
    }

    return {
        open: open, input: input, aiMove: aiMove, period: 0,
        eng: { startPos: startPos, legal: legal, make: make, perft: perft, pickMove: pickMove, evaluate: evaluate, encB: encB, decB: decB, sanOf: sanOf, inCheck: inCheck }
    };
})();
```
