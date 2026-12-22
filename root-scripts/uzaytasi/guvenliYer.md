# uzaytasi.js — guvenliYer() (satır 346)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Verilen ayak konumundan yukarı doğru güvenli bir yer arar; bulunamazsa null
function guvenliYer(w, x, y, z)
{
    for (var k = 0; k <= 8; k++) if (guvenliMi(w, x, y + k, z)) return { x: x, y: y + k, z: z };

    return null;
}
```
