# athenastore.js — magazaAc() (satır 594)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](magazaAc-3.md) · [sonraki](magazaAc-5.md)

```javascript
            if (sec.url !== "")
            {
                gg.image(sec.url, 0, 0, 140, 142);
            }
            else if (gor !== undefined)
            {
                gorselCiz(gg, gor.b, Math.floor((140 - gor.b.w * 2) / 2), Math.floor((142 - gor.b.h * 2) / 2), 2);
            }
            else
            {
                gg.rect(argb(0xFF, 0x0A0F1C));
                desenCiz(gg, BAYKUS, {
                    G: argb(0x55, 0xE8B84A), D: argb(0x55, 0xB88A2A), W: argb(0x66, 0xFFFFFF), K: argb(0x66, 0x101018), B: argb(0x55, 0xF08A2E)
                }, 14, 25, 8);
            }
        }

        // --- Ürün bilgileri ---
        etiket(ui, null, S + "6" + S + "l" + kisalt(sec.ad, 16), 322, 68, 110, 12, 0xFFFFFF, 0);
        etiket(ui, null, S + "3▸ " + sec.kat, 322, 81, 110, 10, 0xFFFFFF, 0);

        var acik = ui.text(S + "f" + sec.acik).id("acik");

        yer(acik, 322, 96, 110, 56);
        acik.color(0xC9D3EA, false);

        for (i = 0; i < sec.oz.length && i < 3; i++)
        {
            etiket(ui, null, S + "b◆ " + S + "7" + kisalt(sec.oz[i], 18), 322, 156 + i * 11, 110, 10, 0xFFFFFF, 0);
        }

        etiket(ui, null, S + "8" + (idx + 1) + " / " + liste.length, 322, 196, 110, 10, 0xFFFFFF, 0);
    }

    // --- Fiyat notu ---
    etiket(ui, "not", S + "6" + S + "lNOT  " + S + "8» " + S + "f" + NOT_METNI, 8, 216, 424, 20, 0xFFFFFF, 0.5);

    // --- Alt düğmeler ---
    var d1 = dugme(ui, "onceki", "◄", 8, 240, 24, 20, argb(0xFF, 0x16203D));
    var d2 = dugme(ui, "sonraki", "►", 34, 240, 24, 20, argb(0xFF, 0x16203D));
```
