# spawnpelerin.js — kanatGorseli() (satır 798)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kanatGorseli-2.md)

```javascript
// kanat formu: devasa yarasa kanatlar\u0131
function kanatGorseli(w, g, tt, ayar, st)
{
    var flap = tt - num(st, "lt_flapt", -100);
    var genlik = 0.22 + (flap >= 0 && flap < 16 ? (1 - flap / 16) * 0.65 : 0);
    var faz = flap >= 0 && flap < 16 ? tt * 0.7 : tt * 0.12;
    var a = Math.sin(faz) * genlik - 0.1;
    var tips = [[3.5, 2.1, 0.7], [3.9, 0.9, 1.1], [3.4, -0.4, 1.3], [2.5, -1.5, 1.0]];
    var wr = [1.5, 1.3, 0.2];
    var taban = [0.25, -0.5, 0.15];
    var yog = [0, 14, 22, 30][ayar.fx];
    var side, i, j;

    for (side = -1; side <= 1; side += 2)
    {
        var sx = g.x + g.f[0] * -0.2 + g.r[0] * 0.25 * side, sy = g.y + 1.45, sz = g.z + g.f[2] * -0.2 + g.r[2] * 0.25 * side;

        var dun = function (l)
        {
            var x = l[0] * Math.cos(a) - l[1] * Math.sin(a);
            var y = l[0] * Math.sin(a) + l[1] * Math.cos(a);

            return [sx + g.r[0] * side * x - g.f[0] * l[2], sy + y, sz + g.r[2] * side * x - g.f[2] * l[2]];
        };

        var W0 = dun([0, 0, 0]), WR = dun(wr);
        var kem = [W0, WR], tp = [];

        for (i = 0; i < tips.length; i++) tp.push(dun(tips[i]));

        // kemikler
        var bonlar = [[W0, WR]];

        for (i = 0; i < tp.length; i++) bonlar.push([WR, tp[i]]);

        for (i = 0; i < bonlar.length; i++)
        {
            var b0 = bonlar[i][0], b1 = bonlar[i][1];
            var L = Math.sqrt(Math.pow(b1[0] - b0[0], 2) + Math.pow(b1[1] - b0[1], 2) + Math.pow(b1[2] - b0[2], 2));
            var n = Math.max(2, Math.round(L / 0.32));
```
