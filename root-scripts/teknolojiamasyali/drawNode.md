# teknolojiamasyali.js — drawNode() (satır 1261)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// başlıktaki düğüm simgesi: merkezde çip, çevresinde bağlantı uçları
function drawNode(g, cx, cy)
{
    g.shadow(cx - 11, cy - 11, 22, 22, argb(170, 20, 220, 255), argb(0, 20, 220, 255), 10);

    g.rect(cx - 5, cy - 5, 11, 11, argb(255, 10, 60, 80));
    g.rect(cx - 4, cy - 4, 9, 9, argb(255, 40, 220, 255));
    g.rect(cx - 2, cy - 2, 5, 5, argb(255, 6, 40, 56));

    for (var i = -3; i <= 3; i += 3)
    {
        g.rect(cx + i, cy - 8, 1, 3, argb(255, 255, 60, 200));
        g.rect(cx + i, cy + 6, 1, 3, argb(255, 255, 60, 200));
        g.rect(cx - 8, cy + i, 3, 1, argb(255, 255, 60, 200));
        g.rect(cx + 6, cy + i, 3, 1, argb(255, 255, 60, 200));
    }
}
```
