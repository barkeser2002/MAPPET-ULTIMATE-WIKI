# kaosparcalama.js — hedefYer() (satır 360)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// par\u00e7an\u0131n yere d\u00fc\u015ft\u00fc\u011f\u00fc nokta (merkez etraf\u0131nda sa\u00e7\u0131lm\u0131\u015f)
function hedefYer(rec, i)
{
    var a = hr(rec.seed, i, 3) * Math.PI * 2;
    var r = 0.7 + hr(rec.seed, i, 4) * 1.15;

    return [rec.x + Math.cos(a) * r, rec.gy + 0.14, rec.z + Math.sin(a) * r];
}
```
