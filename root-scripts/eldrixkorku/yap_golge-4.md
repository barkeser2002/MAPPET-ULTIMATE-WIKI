# eldrixkorku.js — yap_golge() (satır 1022)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](yap_golge-3.md) · [sonraki](yap_golge-5.md)

```javascript
            var y = q.y;

            if (zemin && q.yer) y = zeminY(dunya, q.x, ty + a.dy, q.z);

            // Hedef ona bakınca duman olup yok olur
            if (kaybol && sn > 0.6 && ln > 0.01 && Math.abs(ly) < 0.8)
            {
                var vx = q.x - tx, vz = q.z - tz;
                var L = Math.sqrt(vx * vx + vz * vz);

                if (L > 0.5 && L < 48 && (vx * lx + vz * lz) / (L * ln) > 0.86)
                {
                    a.olu = true;
                    parcacikAt(hh, "largesmoke", q.x, y + 1, q.z, 30, 0.3, 0.8, 0.3, 0.03);

                    try { hh.playSound("entity.endermen.teleport", q.x, y, q.z, 1, 0.8); } catch (e1) {}

                    continue;
                }
            }

            var yaw = bak ? bakisYaw(tx - q.x, tz - q.z) : a.rast;

            if (hareket === HR_YOKOL) yaw = bakisYaw(q.x - tx, q.z - tz);   // sırtı hedefe dönük (saklanmış)

            morfGoster(hh, morf, tick, q.x, y, q.z, yaw, 0);
            canli++;

            if (duman && no % 3 === 0) parcacikAt(hh, "largesmoke", q.x, y + 1, q.z, 2, 0.25, 0.7, 0.25, 0.01);

            if (ayak && ilk && no % 3 === 0 && (hareket === HR_YAKLASAN || hareket === HR_KOVALAYAN || hareket === HR_DONEN))
            {
                try { hh.playSound("block.stone.step", q.x, y, q.z, 0.8, 0.85 + Math.random() * 0.3); } catch (e2) {}
            }

            ilk = false;
        }

        return canli;
    };

    var statik = (hareket === HR_SABIT && !takip && !kaybol && !ayak && !duman);
```
