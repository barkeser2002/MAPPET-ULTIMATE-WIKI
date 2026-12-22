# TelekineziByPolat.js — hedefEfekti() (satır 161)

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](hedefEfekti.md)

```javascript
    // 5b) Beyaz parlayan kivilcimlar (endRod) yukari suzulur
    if (BEYAZ_KIVILCIM && adim % 2 === 0)
    {
        par(world, 'endRod', cx, cy, cz, adet(2), 0.5, 0.8, 0.5, 0.02);
    }

    // 5c) 10 farkli partikul turu
    cesitli(world, cx, cy, cz, adim);

    // 6) Yakalama animasyonu (ilk adimlar): ayaktan yayilan iki sok dalgasi + yukselen sutun
    if (adim < 14)
    {


        for (var c = 0; c < 6; c++)
        {
            var ac = c * 1.0472 + adim * 0.5;

            toz(world, PARLAK, cx + Math.cos(ac) * 0.35, cy - 1.0 + adim * 0.22, cz + Math.sin(ac) * 0.35);
        }
    }
}
```
