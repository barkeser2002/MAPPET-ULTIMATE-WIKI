# spatial_interference.js — aralikSn() (satır 685)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  ZAMANLAYICILAR (bellekte; sunucu yeniden başlayınca sıfırlanır)
// ---------------------------------------------------
function aralikSn(L, sik, yavas, hizli)
{
    var t = sinirla((L - 0.5) / 4.5, 0, 1);
    var taban = yavas + (hizli - yavas) * t;
    var f = (6 - sinirla(sik, 1, 5)) / 3;

    return [Math.max(0.4, taban * f * 0.7), Math.max(0.8, taban * f * 1.3)];
}
```
