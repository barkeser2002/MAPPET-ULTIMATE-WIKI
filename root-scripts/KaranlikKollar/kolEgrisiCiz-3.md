# KaranlikKollar.js — kolEgrisiCiz() (satır 231)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](kolEgrisiCiz-2.md) · [sonraki](kolEgrisiCiz-4.md)

```javascript
    if (pence)
    {
        // Avuç (küçük küre)
        for (var av = 0; av < 5; av++)
        {
            var u = Math.random() * 2 - 1;
            var fa = Math.random() * 6.2832;
            var sq2 = Math.sqrt(1 - u * u);

            karaToz(world, el.x + el.tx * 0.1 + sq2 * Math.cos(fa) * 0.2, el.y + el.ty * 0.1 + u * 0.2, el.z + el.tz * 0.1 + sq2 * Math.sin(fa) * 0.2);
        }

        for (var k = 0; k < KOL_PARMAK; k++)
        {
            var ak = k * 6.2832 / KOL_PARMAK + adim * 0.04;
            var ck = Math.cos(ak), sk = Math.sin(ak);
            var acik = 0.75 + 0.25 * Math.sin(adim * 0.12 + k * 0.9);

            for (var mm = 1; mm <= 3; mm++)
            {
                var tm = mm / 3;
                var ileri = 0.12 + 0.55 * tm;                       // teğet boyunca ileri
                var rad = (0.4 * acik) * (1 - 0.6 * tm) + 0.08;      // uca doğru içe kıvrılır (pençe)

                karaToz(world,
                    el.x + el.tx * ileri + (el.ax * ck + el.bx * sk) * rad,
                    el.y + el.ty * ileri + (el.ay * ck + el.by * sk) * rad,
                    el.z + el.tz * ileri + (el.az * ck + el.bz * sk) * rad);
            }
        }
    }

    // 6) Aura: kolun etrafında dalgalanan hafif duman
    if (AURA)
    {
        for (var a = 0; a < 3; a++)
        {
            var ta = Math.random();
            var ea = egriAl(ta, px, py, pz);
            var ra = kolYaricap(ta) * (1.6 + Math.random() * 0.8);
            var aa = Math.random() * 6.2832;
```
