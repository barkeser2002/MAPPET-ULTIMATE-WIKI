# eldrixkorku.js — tamamla() (satır 1737)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  EYLEM YÖNETİMİ
// ---------------------------------------------------
function tamamla(ey)
{
    var d = varsayilanlar(ey.t);
    var p = ey.p || {};

    for (var k in d)
    {
        if (p[k] === undefined) p[k] = d[k];
    }

    return { t: ey.t, p: p };
}
```
