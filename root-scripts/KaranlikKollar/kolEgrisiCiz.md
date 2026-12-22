# KaranlikKollar.js — kolEgrisiCiz() (satır 231)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](kolEgrisiCiz-2.md)

```javascript
// Verilen 4 kontrol noktalı eğri boyunca KALIN siyah kol çizer
// (sarmal şeritler + kesit halkaları + dolgu + dikenli eklemler + pençe + aura).
//  px, py, pz: [başlangıç, kontrol1, kontrol2, uç] | pence: uçta el çizilsin mi
function kolEgrisiCiz(world, px, py, pz, adim, nokta, faz, pence)
{
    var boy = Math.sqrt((px[3] - px[0]) * (px[3] - px[0]) + (py[3] - py[0]) * (py[3] - py[0]) + (pz[3] - pz[0]) * (pz[3] - pz[0])) * 1.3;
    var n = Math.max(10, Math.min(nokta, Math.ceil(boy / 0.22)));
    var tur = KOL_SPIRAL_TUR * Math.max(1, boy / 4.5);   // uzun kolda spiral turu da artar
    var halkaAra = 3;

    for (var i = 0; i <= n; i++)
    {
        var t = i / n;
        var e = egriAl(t, px, py, pz);
        var rr = kolYaricap(t);

        // 1) Sarmal şeritler (zamanla döner)
        for (var sr = 0; sr < KOL_SERIT; sr++)
        {
            var fi = t * tur * 6.2832 - adim * 0.35 + faz + sr * 6.2832 / KOL_SERIT;
            var cf = Math.cos(fi) * rr, sf = Math.sin(fi) * rr;

            karaToz(world, e.x + e.ax * cf + e.bx * sf, e.y + e.ay * cf + e.by * sf, e.z + e.az * cf + e.bz * sf);
        }

        // 2) Kesit halkası: kolu içi dolu, kalın bir boru gibi gösterir
        if (i % halkaAra === 0)
        {
            for (var h = 0; h < KOL_HALKA_NOKTA; h++)
            {
                var ah = h * 6.2832 / KOL_HALKA_NOKTA + t * 4 + adim * 0.05;
                var ch = Math.cos(ah) * rr * 0.95, sh = Math.sin(ah) * rr * 0.95;

                karaToz(world, e.x + e.ax * ch + e.bx * sh, e.y + e.ay * ch + e.by * sh, e.z + e.az * ch + e.bz * sh);
            }
        }
```
