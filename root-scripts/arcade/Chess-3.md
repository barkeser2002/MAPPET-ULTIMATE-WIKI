# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 3/31 · [önceki](Chess-2.md) · [sonraki](Chess-4.md)

```javascript
    var KMG = [-30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30, -30, -40, -40, -50, -50, -40, -40, -30,
               -20, -30, -30, -40, -40, -30, -30, -20, -10, -20, -20, -20, -20, -20, -20, -10, 20, 20, 0, 0, 0, 0, 20, 20, 20, 30, 10, 0, 0, 10, 30, 20];
    var KEG = [-50, -40, -30, -20, -20, -30, -40, -50, -30, -20, -10, 0, 0, -10, -20, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -10, 30, 40, 40, 30, -10, -30,
               -30, -10, 30, 40, 40, 30, -10, -30, -30, -10, 20, 30, 30, 20, -10, -30, -30, -30, 0, 0, 0, 0, -30, -30, -50, -30, -30, -30, -30, -30, -30, -50];

    function initBoard()
    {
        var b = [], i, back = [4, 2, 3, 5, 6, 3, 2, 4];

        for (i = 0; i < 64; i++) b[i] = 0;

        for (i = 0; i < 8; i++)
        {
            b[i] = -back[i];
            b[8 + i] = -1;
            b[48 + i] = 1;
            b[56 + i] = back[i];
        }

        return b;
    }

    function startPos() { return { b: initBoard(), t: 1, cr: 15, ep: -1, hm: 0, fm: 1 }; }

    function encB(b)
    {
        var s = "";

        for (var i = 0; i < 64; i++)
        {
            var v = b[i];

            s += v === 0 ? "." : (v > 0 ? UP.charAt(v - 1) : LOW.charAt(-v - 1));
        }

        return s;
    }

    function decB(str)
    {
        var b = [];

        for (var i = 0; i < 64; i++)
        {
            var ch = str.charAt(i);

            if (ch === ".") b.push(0);
            else
            {
                var u = UP.indexOf(ch);

                b.push(u >= 0 ? u + 1 : -(LOW.indexOf(ch) + 1));
            }
        }

        return b;
    }
```
