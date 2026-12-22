# atari.js — layout() (satır 94)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- oyun durumu
// '0' = bos, '1' = normal tugla, '2' = zirhli tugla (2 vurus)
function layout(lv)
{
    var m = (lv - 1) % 8;
    var arm = Math.min(3, Math.floor((lv - 1) / 2));
    var out = "";

    for (var r = 0; r < ROWS; r++)
    {
        for (var c = 0; c < COLS; c++)
        {
            var on = true;

            if (m === 1) on = ((c + r) % 2 === 0) || r < 2;
            else if (m === 2) on = (c >= 4 - r && c <= 5 + r);
            else if (m === 3) on = (c % 3 !== 2);
            else if (m === 4) on = (Math.abs(c - 4.5) + Math.abs(r - 3) <= 5);
            else if (m === 5) on = (r % 2 === 0);
            else if (m === 6) on = (r === 0 || r === ROWS - 1 || c === 0 || c === COLS - 1 || r === 3);
            else if (m === 7) on = ((c + (r % 2) * 2) % 4 !== 3);

            out += on ? (r < arm ? "2" : "1") : "0";
        }
    }

    return out;
}
```
