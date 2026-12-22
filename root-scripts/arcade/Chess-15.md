# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 15/31 · [önceki](Chess-14.md) · [sonraki](Chess-16.md)

```javascript
        assign(s, n);
    }

    function insufficient(b)
    {
        var minors = 0;

        for (var i = 0; i < 64; i++)
        {
            var a = Math.abs(b[i]);

            if (a === 1 || a === 4 || a === 5) return false;
            if (a === 2 || a === 3) minors++;
        }

        return minors <= 1;
    }

    function updateStatus(s)
    {
        var pos = posOf(s), leg = legal(pos), chk = inCheck(pos);
        var last = s.keys[s.keys.length - 1], rep = 0, i;

        s.chk = chk;
        s.ph = "play";
        s.res = "";
        s.win = 0;

        for (i = 0; i < s.keys.length; i++) if (s.keys[i] === last) rep++;

        if (leg.length === 0)
        {
            s.ph = "over";

            if (chk)
            {
                s.win = -s.t;
                s.res = (s.t === 1 ? "Siyah" : "Beyaz") + " kazand\u0131";
                s.res2 = "\u015eAH MAT";
            }
            else { s.res = "PAT"; s.res2 = "Berabere"; }
        }
        else if (s.hm >= 100) { s.ph = "over"; s.res = "Berabere"; s.res2 = "50 hamle kural\u0131"; }
        else if (insufficient(pos.b)) { s.ph = "over"; s.res = "Berabere"; s.res2 = "Yetersiz materyal"; }
        else if (rep >= 3) { s.ph = "over"; s.res = "Berabere"; s.res2 = "3 kez tekrar"; }
    }

    function legalFrom(s, sq)
    {
        var all = legal(posOf(s)), out = [];

        for (var i = 0; i < all.length; i++) if ((all[i] & 63) === sq) out.push(all[i]);

        return out;
    }
```
