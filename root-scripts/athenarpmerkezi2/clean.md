# athenarpmerkezi2.js — clean() (satır 538)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sade metin: kontrol karakterleri ve renk kodlarini temizler
function clean(s, max)
{
    s = String(s === undefined || s === null ? "" : s).replace(/\u00a7./g, "").replace(/\u00a7/g, "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "");
    s = kirp(s);

    return s.length > max ? s.substring(0, max) : s;
}
```
