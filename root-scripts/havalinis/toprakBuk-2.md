# havalinis.js — toprakBuk() (satır 87)

[← havalinis.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](toprakBuk.md) · [sonraki](toprakBuk-3.md)

```javascript
            done[key] = true;
            world.setBlock(air, x, y, z);
        }
    }

    // Merkez cukuru
    var D = CFG.CRACK_DEPTH_MAX;
    carve(cx, cz, D);
    carve(cx + 1, cz, D - 1); carve(cx - 1, cz, D - 1);
    carve(cx, cz + 1, D - 1); carve(cx, cz - 1, D - 1);

    // Zikzak catlak kollari
    var base = Math.random() * Math.PI * 2;
    for (var k = 0; k < CFG.CRACK_BRANCHES; k++) {
        var ang = base + k * (Math.PI * 2 / CFG.CRACK_BRANCHES) + (Math.random() - 0.5) * 0.6;
        var len = R * (0.7 + Math.random() * 0.3);
        for (var s = 1; s <= len; s += 0.5) {
            ang += (Math.random() - 0.5) * 0.35;
            var fx_ = cx + 0.5 + Math.cos(ang) * s;
            var fz_ = cz + 0.5 + Math.sin(ang) * s;
            var bx = Math.floor(fx_), bz = Math.floor(fz_);
            var t = s / len;
            var depth = Math.max(1, Math.round(D * (1 - t) + 0.4));
            carve(bx, bz, depth);
            if (t < 0.5 && Math.random() < 0.5) carve(bx + (Math.random() < 0.5 ? 1 : -1), bz, Math.max(1, depth - 1));
            if (Math.random() < 0.06 && t < 0.8) {
                var sa = ang + (Math.random() < 0.5 ? 1 : -1) * (0.7 + Math.random() * 0.5);
                for (var q = 1; q <= 3; q++) carve(Math.floor(fx_ + Math.cos(sa) * q), Math.floor(fz_ + Math.sin(sa) * q), 1);
            }
        }
    }
```
