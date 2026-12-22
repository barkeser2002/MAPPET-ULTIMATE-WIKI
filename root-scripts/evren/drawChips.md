# evren.js — drawChips() (satır 1537)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// saldırı oranı seçici (sadece sald\u0131r\u0131 eylemi varken)
function drawChips(pen, c, p, nav, acts)
{
    var has = false, k;

    for (k = 0; k < acts.length; k++) if (acts[k].k === "attack") has = true;

    if (!has) return;

    var y = ACT_Y + 4 * 20 - 2, opts = [50, 75, 100], cw = Math.floor((PW2 - 8) / 3);

    pen.text("G\u00f6nderilecek asker oran\u0131", PX, y - 11, TH.dim);

    for (k = 0; k < 3; k++)
    {
        var on = nav.fr === opts[k], cx = PX + k * (cw + 4);

        pen.rect(cx - 1, y - 1, cw + 2, 18, on ? TH.gold : TH.border);
        pen.grad(cx, y, cw, 16, on ? 0x8a6a20 : TH.card2, on ? 0x5a4410 : TH.card);
        pen.text("%" + opts[k], cx + cw / 2, y + 4, on ? 0xffffff : TH.dim, 0.5);
    }
}
```
