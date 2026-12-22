# guas.js — cizMenu() (satır 467)

[← guas.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](cizMenu.md) · [sonraki](cizMenu-3.md)

```javascript
        panel.rect(r.x, r.y, r.w, r.h, aktifMi ? 0xff163018 : 0xff0c1119);
        panel.gradient(
            r.x,
            r.y,
            r.w,
            r.h / 2,
            aktifMi ? 0xff1f4d22 : KAT_ARKA[kat],
            aktifMi ? 0xff163018 : 0xff0c1119
        );

        panel.rect(r.x, r.y, r.w, 1, aktifMi ? 0xff6dffb0 : renk);
        panel.rect(r.x, r.y + r.h - 1, r.w, 1, 0xff26384b);
        panel.rect(r.x, r.y, 3, r.h, aktifMi ? 0xff6dffb0 : renk);
        panel.rect(r.x + 3, r.y, 22, r.h, 0xff090d13);

        panel.text(
            "" + (g + 1),
            r.x + 14,
            r.y + 15,
            renk,
            0.5,
            0.0
        );

        panel.text(
            GUCLER[g].ad,
            r.x + 32,
            r.y + 7,
            0xffe4edf7,
            0.0,
            0.0
        );

        panel.text(
            GUCLER[g].ac,
            r.x + 32,
            r.y + 22,
            0xff8095aa,
            0.0,
            0.0
        );

        panel.text(
            aktifMi ? "ON" : ">",
            r.x + r.w - 16,
            r.y + 15,
            aktifMi ? 0xff6dffb0 : renk,
            0.5,
            0.0
        );
    }

    panel.rect(436, 315, 200, 100, 0xff0b1018);
    panel.rect(436, 315, 200, 2, 0xffffbd45);

    panel.text("GUNES ENERJISI", 536, 329, 0xffffbd45, 0.5, 0.0);
    panel.text("Enerji dolumu ve yenilenme", 536, 347, 0xff8d9caf, 0.5, 0.0);
    panel.text("UZAY ORTAMI", 536, 370, 0xff63c5ff, 0.5, 0.0);
    panel.text("Gezegenler arasi ucus", 536, 388, 0xff8d9caf, 0.5, 0.0);

    panel.rect(4, MH - 24, MW - 8, 1, 0xff2b4056);
    panel.rect(4, MH - 23, MW - 8, 19, 0xff07090d);
```
