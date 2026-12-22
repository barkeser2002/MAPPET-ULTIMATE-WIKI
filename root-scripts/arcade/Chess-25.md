# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 25/31 · [önceki](Chess-24.md) · [sonraki](Chess-26.md)

```javascript
            drawBox(g, bx, by, L.w, L.h, 0xab47bc, 0xf6);
            TX(g, "S A T R A N \u00c7", bx + L.w / 2, by + 10, 0xedc22e, 0.5, 0);
            TX(g, "Bir mod se\u00e7", bx + L.w / 2, by + 21, 0x78909c, 0.5, 0);

            for (k = 0; k < L.rows.length; k++)
            {
                var id = L.rows[k], ry = by + 34 + k * 24, sel = (s.msel === k);

                GR(g, bx + 6, ry, L.w - 12, 20, C(0xff, sel ? 0x3b2a52 : 0x16202e), C(0xff, sel ? 0x2a1d3c : 0x0e1520));
                border(g, bx + 6, ry, L.w - 12, 20, 1, C(0xff, sel ? 0xab47bc : 0x2a3442));

                if (id === "lv")
                {
                    TX(g, "Zorluk", bx + 14, ry + 6, 0x90a4ae);
                    TX(g, "<", bx + L.w - 70, ry + 6, 0xedc22e);
                    TX(g, LV[s.lv - 1], bx + L.w - 41, ry + 6, 0xffffff, 0.5, 0);
                    TX(g, ">", bx + L.w - 18, ry + 6, 0xedc22e, 1, 0);
                }
                else
                {
                    TX(g, nums[id], bx + 14, ry + 6, 0xedc22e);
                    TX(g, labels[id], bx + (id === "cont" ? 40 : 28), ry + 6, id === "cont" ? 0x69f0ae : 0xffffff);
                }
            }

            TX(g, "\u2191\u2193 se\u00e7 \u2022 ENTER onayla \u2022 \u2190\u2192 zorluk", bx + L.w / 2, by + L.h - 15, 0x607d8b, 0.5, 0);

            return;
        }

        if (s.promo)
        {
            var side = s.t;

            drawBox(g, BX + 12, BY + 84, 216, 74, 0x69f0ae, 0xf4);
            TX(g, "Terfi: ta\u015f\u0131 se\u00e7  (1 2 3 4)", BX + 120, BY + 92, 0x69f0ae, 0.5, 0);
```
