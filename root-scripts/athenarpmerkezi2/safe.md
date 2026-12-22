# athenarpmerkezi2.js — safe() (satır 179)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kullanici girdisini arayuzde guvenli gostermek icin: "[" bicim kodu sayildigindan
// ve bolum isareti renk kodu oldugundan temizlenir
function safe(s) { return String(s === undefined || s === null ? "" : s).replace(/\u00a7./g, "").replace(/\u00a7/g, "").replace(/\[/g, "(").replace(/\]/g, ")"); }
```
