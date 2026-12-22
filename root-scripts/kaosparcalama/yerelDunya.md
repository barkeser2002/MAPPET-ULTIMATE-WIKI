# kaosparcalama.js — yerelDunya() (satır 303)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  PAR\u00c7A DURUMU: faza g\u00f6re her par\u00e7an\u0131n merkezi ve d\u00f6nmesi
//  ph: 0 kavrama, 1 kopma, 2 \u00e7arpma, 3 yerde ; k: faz i\u00e7i ilerleme 0..1
// ---------------------------------------------------------------------
function yerelDunya(rec, yawRad, l, ox, oy, oz)
{
    var r = dondur([l[0], l[1], l[2]], yawRad, 0, 0);

    return [rec.x + r[0] + ox, oy + r[1], rec.z + r[2] + oz];
}
```
