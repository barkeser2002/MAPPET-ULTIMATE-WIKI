# KaranlikKollar.js — omuz() (satır 412)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// s: +1 sağ kol, -1 sol kol. Omuz noktası
function omuz(pos, y, s)
{
    return {
        x: pos.x + y.yanX * OMUZ_YAN * s - y.onX * OMUZ_ARKA,
        y: pos.y + OMUZ_YUKSEKLIK,
        z: pos.z + y.yanZ * OMUZ_YAN * s - y.onZ * OMUZ_ARKA
    };
}
```
