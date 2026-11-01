# HologramMenu.js — cizPanel() (satır 59)

[← HologramMenu.js](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](cizPanel-2.md) · [sonraki](cizPanel-4.md)

```javascript
        panel.rect(bx+18, by+82, 72, 2, b.renk);

        // İkon köşe süslemeleri
        panel.rect(bx+18, by+12, 8, 2, 0xffffffff);
        panel.rect(bx+18, by+12, 2, 8, 0xffffffff);
        panel.rect(bx+82, by+12, 8, 2, 0xffffffff);
        panel.rect(bx+88, by+12, 2, 8, 0xffffffff);
        panel.rect(bx+18, by+82, 8, 2, 0xffffffff);
        panel.rect(bx+18, by+76, 2, 8, 0xffffffff);
        panel.rect(bx+82, by+82, 8, 2, 0xffffffff);
        panel.rect(bx+88, by+76, 2, 8, 0xffffffff);

        // Buton etiketleri
        panel.text(b.label1, bx + btnW/2, by + 92, b.renk, 0.5, 0.0);
        panel.text(b.label2, bx + btnW/2, by + 106, b.renk, 0.5, 0.0);

        // Ayırıcı
        panel.rect(bx+10, by+122, btnW-20, 1, b.renk);

        // Alt bilgiler
        panel.text("STATUS: READY", bx + btnW/2, by + 130, 0xff2a7a9a, 0.5, 0.0);
        panel.text("CLEARANCE: A7", bx + btnW/2, by + 144, 0xff2a5a6a, 0.5, 0.0);

        panel.rect(bx+10, by+158, btnW-20, 1, 0xff003344);

        // Nabız çizgisi
        for (var p = 0; p < 6; p++)
        {
            var nh = (p % 2 === 0) ? 10 : 4;
            panel.rect(bx+14 + p*14, by+165, 8, nh, 0xff003355);
        }

        // HOVER alanı göstergesi (alt kısım)
        panel.rect(bx+4, by+btnH-30, btnW-8, 22, 0xff010810);
        panel.text("[ EXECUTE ]", bx + btnW/2, by+btnH-24, b.renk, 0.5, 0.0);
    }

    // === ALT 3 BİLGİ PANELİ ===
    var altY = 340;
    var altH = 82;
    var altW = 218;

    // Sol — Security Status
    panel.rect(8, altY, altW, altH, 0xff030f1e);
    panel.rect(8, altY, altW, 2, 0xff005a7a);
    panel.rect(8, altY, 2, altH, 0xff005a7a);
```
