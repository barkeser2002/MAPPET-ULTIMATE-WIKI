# NPCPolat.js — sha256Hex() (satır 205)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](sha256Hex.md) · [sonraki](sha256Hex-3.md)

```javascript
    bayt.push(0, 0, 0, 0, (bitUzunluk >>> 24) & 255, (bitUzunluk >>> 16) & 255, (bitUzunluk >>> 8) & 255, bitUzunluk & 255);

    for (var blok = 0; blok < bayt.length; blok += 64)
    {
        var w = [];
        var t;

        for (t = 0; t < 16; t++)
        {
            w[t] = (bayt[blok + 4 * t] << 24) | (bayt[blok + 4 * t + 1] << 16) | (bayt[blok + 4 * t + 2] << 8) | bayt[blok + 4 * t + 3];
        }

        for (t = 16; t < 64; t++)
        {
            var s0 = sagaDondur(w[t - 15], 7) ^ sagaDondur(w[t - 15], 18) ^ (w[t - 15] >>> 3);
            var s1 = sagaDondur(w[t - 2], 17) ^ sagaDondur(w[t - 2], 19) ^ (w[t - 2] >>> 10);

            w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
        }

        var va = H[0], vb = H[1], vc = H[2], vd = H[3], ve = H[4], vf = H[5], vg = H[6], vh = H[7];

        for (t = 0; t < 64; t++)
        {
            var S1 = sagaDondur(ve, 6) ^ sagaDondur(ve, 11) ^ sagaDondur(ve, 25);
            var ch = (ve & vf) ^ (~ve & vg);
            var t1 = (vh + S1 + ch + K[t] + w[t]) | 0;
            var S0 = sagaDondur(va, 2) ^ sagaDondur(va, 13) ^ sagaDondur(va, 22);
            var maj = (va & vb) ^ (va & vc) ^ (vb & vc);
            var t2 = (S0 + maj) | 0;

            vh = vg;
            vg = vf;
            vf = ve;
            ve = (vd + t1) | 0;
            vd = vc;
            vc = vb;
            vb = va;
            va = (t1 + t2) | 0;
        }

        H[0] = (H[0] + va) | 0;
        H[1] = (H[1] + vb) | 0;
        H[2] = (H[2] + vc) | 0;
        H[3] = (H[3] + vd) | 0;
        H[4] = (H[4] + ve) | 0;
        H[5] = (H[5] + vf) | 0;
        H[6] = (H[6] + vg) | 0;
        H[7] = (H[7] + vh) | 0;
    }

    var hex = "";
```
