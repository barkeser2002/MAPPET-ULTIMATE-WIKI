# codemanbilgisayar.js — cizDuvar() (satır 1351)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](cizDuvar-2.md)

```javascript
                L.gr(cx, yy + uz, 6, R(uz * 0.4), alfa(renk, 0x30 - b2 * 6), 0);
            }
        }
        cizDaglar(L, W, H, 0xff061612, 0.72, 11);
        cizDaglar(L, W, H, 0xff020807, 0.82, 23);
    } else if (d.tur === "batim") {
        L.gr(0, R(H * 0.35), W, R(H * 0.3), 0, alfa(0xffffb36b, 0x66));
        var gx = R(W * 0.5), gy = R(H * 0.62);
        parilti(L, gx, gy, R(H * 0.4), d.c, 0x2a);
        daire(L, gx, gy, R(H * 0.13), 0xffffd27a, 1);
        cizDaglar(L, W, H, 0xff5a1f3a, 0.58, 5);
        cizDaglar(L, W, H, 0xff2a0f24, 0.66, 17);
        L.gr(0, R(H * 0.7), W, H - R(H * 0.7), 0xff1a0b1c, 0xff0a050c);
        for (i = 0; i < 9; i++) {
            var lw = R(H * 0.26 * (1 - i / 10));
            L.r(gx - lw / 2, R(H * 0.72) + i * 5, lw, 1, alfa(0xffffd27a, 0x88 - i * 8));
        }
    } else if (d.tur === "ay") {
        var mx = R(W * 0.5), my = R(H * 0.36), mr = R(H * 0.17);
        parilti(L, mx, my, R(mr * 2.4), d.c, 0x30);
        daire(L, mx, my, mr, 0xffb3202a, 1);
        daire(L, mx + R(mr * 0.3), my - R(mr * 0.2), R(mr * 0.22), 0x33000000, 2);
        daire(L, mx - R(mr * 0.35), my + R(mr * 0.3), R(mr * 0.15), 0x33000000, 2);
        for (i = 0; i < 4; i++) L.gr(0, R(H * (0.5 + i * 0.07)), W, R(H * 0.06), 0, alfa(0xff5a1018, 0x40));
        cizDaglar(L, W, H, 0xff12040a, 0.74, 31);
        L.gr(0, R(H * 0.85), W, R(H * 0.15) + 1, 0xff12040a, 0xff050104);
    }
}
```
