# test.js — aksiyonPaint() (satır 3555)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](aksiyonPaint-2.md)

```javascript
            cizgiCiz(grid, bx, by, gx, gy, st.paintRenk, st.paintFirca);
            tuvalYaz(p, grid);
            ss(p, "pc_paint_bas", "");
            yerindeCiz(c, p, durumOku(p));
            return;
        }

        undoPush(p, grid);
        if (alet2 === "doldur") {
            doldur(grid, gx, gy, st.paintRenk);
        } else {
            var renk2 = (alet2 === "silgi") ? 0xffffffff : st.paintRenk;
            fircaBas(grid, gx, gy, renk2, st.paintFirca);
        }
        tuvalYaz(p, grid);
        yerindeCiz(c, p, durumOku(p));
        return;
    }
}
```
