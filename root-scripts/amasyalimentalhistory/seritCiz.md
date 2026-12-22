# amasyalimentalhistory.js — seritCiz() (satır 1533)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function seritCiz(B, kareler, idx, x, y, w, h)
{
    var n = kareler.length;

    if (n === 0) return;

    var seg = Math.min(n, 180);
    var gen = w / seg;

    for (var i = 0; i < seg; i++)
    {
        var k = kareler[Math.floor(i * n / seg)];
        var rk = (KAT[k.k] || KAT.rp).renk;

        B.g.rect(Math.floor(x + i * gen), y, Math.max(1, Math.floor(gen) - (gen > 3 ? 1 : 0)), h, argb(rk, 170));
    }

    var cx = Math.floor(x + (idx + 0.5) * w / n);

    B.g.rect(cx - 1, y - 3, 3, h + 6, argb(0xffffff, 255));
}
```
