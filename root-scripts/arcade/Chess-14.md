# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 14/31 · [önceki](Chess-13.md) · [sonraki](Chess-15.md)

```javascript
            if (curScore > MATE - 100) break;
        }

        return best;
    }

    // ================================================================ OYUN DURUMU
    function posOf(s) { return { b: decB(s.b), t: s.t, cr: s.cr, ep: s.ep, hm: s.hm, fm: s.fm }; }

    function epUsable(pos)
    {
        if (pos.ep < 0) return false;

        var r = pos.ep >> 3, c = pos.ep & 7, pr = r + pos.t;

        if (pr < 0 || pr > 7) return false;

        return (c > 0 && pos.b[pr * 8 + c - 1] === pos.t) || (c < 7 && pos.b[pr * 8 + c + 1] === pos.t);
    }

    function keyOf(pos) { return encB(pos.b) + pos.t + pos.cr + (epUsable(pos) ? pos.ep : -1); }

    function newState(prev)
    {
        var s = {
            ph: "play", mnu: true, fresh: true, msel: 0,
            mode: 1, me: 1, pm: (prev && prev.pm) || 1, lv: (prev && prev.lv) || 2, th: (prev && prev.th) || 0,
            b: encB(initBoard()), t: 1, cr: 15, ep: -1, hm: 0, fm: 1,
            lm: null, sel: -1, cur: 52, mv: [], keys: [], und: [],
            flip: false, think: false, promo: null, hint: null,
            chk: false, res: "", win: 0, cm: false
        };

        s.keys.push(keyOf(posOf(s)));
        s.msel = s.pm - 1;

        return s;
    }

    function assign(s, n)
    {
        var k;

        for (k in s) if (s.hasOwnProperty(k)) delete s[k];
        for (k in n) if (n.hasOwnProperty(k)) s[k] = n[k];
    }

    function begin(s, mode, me)
    {
        var n = newState(s);

        n.mnu = false;
        n.fresh = false;
        n.mode = mode;
        n.me = me;
        n.pm = mode === 2 ? 3 : (me === 1 ? 1 : 2);
        n.flip = (mode === 1 && me === -1);
        n.cur = n.flip ? 11 : 52;
```
