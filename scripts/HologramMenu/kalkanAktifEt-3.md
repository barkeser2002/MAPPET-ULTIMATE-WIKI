# HologramMenu.js — kalkanAktifEt() (satır 308)

[← HologramMenu.js](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](kalkanAktifEt-2.md) · [sonraki](kalkanAktifEt-4.md)

```javascript
            // Y ekseninde
            var distYMin = ey - minY;
            var distYMax = maxY - ey;
            // Z ekseninde
            var distZMin = ez - minZ;
            var distZMax = maxZ - ez;

            var pushX = 0, pushY = 0, pushZ = 0;
            var itilmeli = false;

            if (içerde)
            {
                // İçerdeyse en yakın duvara doğru it
                var md = Math.min(distXMin, distXMax, distYMin, distYMax, distZMin, distZMax);
                if (md === distXMin)      { pushX = -G; }
                else if (md === distXMax) { pushX =  G; }
                else if (md === distYMin) { pushY = -G; }
                else if (md === distYMax) { pushY =  G; }
                else if (md === distZMin) { pushZ = -G; }
                else                      { pushZ =  G; }
                itilmeli = true;
            }
            else
            {
                // Dışarıdaysa — sınıra S kadar yakınsa it
                // X duvarları
                if (ey >= minY && ey <= maxY && ez >= minZ && ez <= maxZ)
                {
                    if (distXMin >= 0 && distXMin < S) { pushX = -G * (1 - distXMin/S); itilmeli = true; }
                    else if (distXMax >= 0 && distXMax < S) { pushX = G * (1 - distXMax/S); itilmeli = true; }
                }
                // Z duvarları
                if (ey >= minY && ey <= maxY && ex >= minX && ex <= maxX)
                {
                    if (distZMin >= 0 && distZMin < S) { pushZ = -G * (1 - distZMin/S); itilmeli = true; }
```
