# RuhDegistirmePolat.js — takasTick() (satır 422)

[← RuhDegistirmePolat.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](takasTick-2.md)

```javascript
            if (dxz > 0.05) cek(a, b, dx, dz, dxz);
        }
        else
        {
            // Yeterince yakınlar: yerlerinden kayarlarsa geri koy
            if (d.pinA !== undefined)
            {
                var ka = (pa.x - d.pinA.x) * (pa.x - d.pinA.x) + (pa.z - d.pinA.z) * (pa.z - d.pinA.z);
                var kb = (pb.x - d.pinB.x) * (pb.x - d.pinB.x) + (pb.z - d.pinB.z) * (pb.z - d.pinB.z);

                if (ka > 0.09) tpEt(c, a, d.pinA.x, d.pinA.y, d.pinA.z, d.pinA.yaw);
                if (kb > 0.09) tpEt(c, b, d.pinB.x, d.pinB.y, d.pinB.z, d.pinB.yaw);
            }

            // Geri sayım (3, 2, 1)
            if (d.temas % 20 === 1)
            {
                var kalan = Math.ceil((temasTick - d.temas) / 20);
                var yazi = "Takas: " + Math.max(1, Math.min(kalan, AYAR.temasSn)) + " sn";

                aksiyonBar(c, a, yazi);
                aksiyonBar(c, b, yazi);
            }
        }

        if (d.temas >= temasTick)
        {
            takasYap(a, b);
            parcacik(a, "portal", 40);
            parcacik(b, "portal", 40);
            serbest(c, d, "Takas tamamlandı! Envanter ve görünüm değişti.");

            return;
        }
    }
    catch (err)
    {
        hataGoster(c, "tick", err);
        serbest(c, d, "");

        return;
    }

    c.scheduleScript(1, function (ctx)
    {
        takasTick(ctx, d);
    });
}
```
