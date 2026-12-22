# eldrixkorku.js — arkaPlan() (satır 2961)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](arkaPlan.md)

```javascript
    g.rect(m + 7, m + 53, solW, 168, argb(0x66, 0x000000));
    g.rect(m + sagX, m + 53, sagW, 168, argb(0x55, 0x000000));
    g.rect(m + 7, m + 53, solW, 1, argb(0x99, 0xA55BFF));
    g.rect(m + sagX, m + 53, sagW, 1, argb(0x99, 0xA55BFF));

    // ince tarama çizgileri
    for (var y = 56; y < 220; y += 4) g.rect(m + 7, m + y, W - 14, 1, argb(0x0A, 0xFFFFFF));

    // alt çubuk
    g.rect(m + 1, m + H - 52, W - 2, 51, argb(0x66, 0x000000));
    g.rect(m + 1, m + H - 52, W - 2, 1, argb(0x77, 0xA55BFF));
}
```
