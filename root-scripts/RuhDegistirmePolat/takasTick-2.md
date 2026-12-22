# RuhDegistirmePolat.js — takasTick() (satır 422)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](takasTick.md) · [sonraki](takasTick-3.md)

```javascript
        // Yakınlık sayacı: aralarında 1 blok (temasMesafe) ya da daha az mesafe varsa işler
        if (dxz <= AYAR.temasMesafe && Math.abs(dy) <= 1.8) d.temas++;
        else if (dxz > AYAR.temasBirakma || Math.abs(dy) > 2.5) d.temas = 0;

        // Yakınlığın ilk anında oldukları yeri sabitle (kımıldayamasınlar)
        if (d.temas === 1)
        {
            d.pinA = { x: pa.x, y: pa.y, z: pa.z, yaw: bakisYaw(dx, dz) };
            d.pinB = { x: pb.x, y: pb.y, z: pb.z, yaw: bakisYaw(-dx, -dz) };
        }

        if (d.temas === 0)
        {
            // Henüz yeterince yakın değiller: yürüt, süre dolduysa ZORLA yaklaştır
            if (d.tick >= AYAR.zorlaSn * 20)
            {
                d.zorlaSay = (d.zorlaSay === undefined ? 0 : d.zorlaSay) + 1;

                if (d.zorlaSay > 3) { serbest(c, d, "Takas iptal: oyuncular bir araya getirilemedi."); return; }

                if (zorlaBulustur(c, a, b))
                {
                    mesaj(a, "Zorla yan yana getirildin!");
                    mesaj(b, "Zorla yan yana getirildin!");
                    c.scheduleScript(1, function (ctx) { takasTick(ctx, d); });

                    return;
                }

                serbest(c, d, "Takas iptal: oyuncuların buluşabileceği boş bir nokta bulunamadı.");

                return;
            }
```
