# zihintasi.js — hepsiniBirak() (satır 709)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function hepsiniBirak(c, p, bildir)
{
    var l = tutOku(p);

    for (var i = 0; i < l.length; i++) hedefSerbest(c, p, l[i], bildir);

    tutYaz(p, []);

    return l.length;
}
```
