# ceo_poster.js — rastgeleOdul() (satır 154)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  ODUL YARDIMCILARI
// =====================================================================
function rastgeleOdul()
{
    var top = 0, i;
    for (i = 0; i < ODULLER.length; i++) top += ODULLER[i].agirlik;
    var r = Math.random() * top;
    for (i = 0; i < ODULLER.length; i++)
    {
        r -= ODULLER[i].agirlik;
        if (r <= 0) return ODULLER[i];
    }
    return ODULLER[ODULLER.length - 1];
}
```
