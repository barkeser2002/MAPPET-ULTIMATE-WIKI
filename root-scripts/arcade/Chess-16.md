# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 16/31 · [önceki](Chess-15.md) · [sonraki](Chess-17.md)

```javascript
    // hamleyi uygular; { cap, chk, over, castle }
    function applyMove(s, m)
    {
        var ps = posOf(s), list = legal(ps), np = make(ps, m);
        var from = m & 63, to = (m >> 6) & 63;
        var cap = ps.b[to] !== 0 || (Math.abs(ps.b[from]) === 1 && (from & 7) !== (to & 7));
        var castle = Math.abs(ps.b[from]) === 6 && Math.abs((to & 7) - (from & 7)) === 2;
        var san = sanOf(ps, m, list, np);

        s.und.push({ b: s.b, t: s.t, cr: s.cr, ep: s.ep, hm: s.hm, fm: s.fm, lm: s.lm, nm: s.mv.length, nk: s.keys.length });

        s.b = encB(np.b);
        s.t = np.t;
        s.cr = np.cr;
        s.ep = np.ep;
        s.hm = np.hm;
        s.fm = np.fm;
        s.lm = [from, to];
        s.mv.push(san);
        s.keys.push(keyOf(np));
        s.sel = -1;
        s.hint = null;
        s.promo = null;

        updateStatus(s);

        return { cap: cap, chk: s.chk, over: s.ph === "over", castle: castle };
    }

    function humanTurn(s)
    {
        return s.ph === "play" && !s.mnu && !s.think && !s.promo && (s.mode === 2 || s.t === s.me);
    }

    function commitStats(p, s)
    {
        if (s.cm || s.ph !== "over") return;

        s.cm = true;

        if (s.mode !== 1) return;

        var st = p.getStates();

        if (s.win === s.me) st.add("ch.win", 1);
        else if (s.win === 0) st.add("ch.draw", 1);
        else st.add("ch.loss", 1);
    }
```
