# doom.js — onarAdim() (satır 3107)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Suresi dolan kirik bloklari geri koyar (isin kapaliyken ve oyuncu oluyken de calisir)
function onarAdim(c, p, r, w)
{
    var n = 0;

    while (r.kirik.length > 0 && r.kirik[0].t <= r.t && n < 12)
    {
        onarBir(r.kirik.shift());
        n++;
    }
}
```
