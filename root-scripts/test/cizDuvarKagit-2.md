# test.js — cizDuvarKagit() (satır 1349)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cizDuvarKagit.md)

```javascript
        }
    } else {
        var pr = Math.floor(h * 0.3);
        var px = x + Math.floor(w * 0.74);
        var py = y + Math.floor(h * 0.3);
        for (var yy = -pr; yy <= pr; yy++) {
            var half = Math.floor(Math.sqrt(pr * pr - yy * yy));
            G.rect(px - half, py + yy, half * 2, 1, renkAlpha(d.c, 0xaa));
        }
        for (var yh = -pr; yh <= 0; yh++) {
            var half2 = Math.floor(Math.sqrt(pr * pr - yh * yh));
            G.rect(px - half2 + Math.floor(pr * 0.35), py + yh, Math.floor(half2 * 0.7), 1, 0x33ffffff);
        }
        if (tur === 3) {
            G.rect(px - pr - 26, py, pr * 2 + 52, 2, 0x66e0d0ff);
            G.rect(px - pr - 12, py + 4, pr * 2 + 24, 1, 0x44e0d0ff);
        }
    }

    G.text("EZOIC OS", x + w - 14, y + h - 22, 0x18ffffff, 1, 0);
}
```
