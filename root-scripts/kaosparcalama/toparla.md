# kaosparcalama.js — toparla() (satır 523)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// bulundu\u011fu fazdan toparlanmaya ge\u00e7er
function toparla(rec, now)
{
    if (rec.rf0 > 0) return false;

    var f = faz(rec, now);

    rec.fr = { ph: f.ph, k: f.k };
    rec.rf0 = now;

    return true;
}
```
