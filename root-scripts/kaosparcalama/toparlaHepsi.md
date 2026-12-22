# kaosparcalama.js — toparlaHepsi() (satır 535)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function toparlaHepsi(p, now)
{
    var l = kayitOku(p), n = 0;

    for (var i = 0; i < l.length; i++) if (toparla(l[i], now)) n++;

    kayitYaz(p, l);

    return n;
}
```
