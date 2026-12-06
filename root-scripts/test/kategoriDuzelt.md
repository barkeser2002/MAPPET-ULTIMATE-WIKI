# test.js — kategoriDuzelt() (satır 4290)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function kategoriDuzelt(k) {
    var l = lk(trAscii(k));
    if (l.indexOf("sehir") >= 0 || l.indexOf("city") >= 0) return "Sehir";
    if (l.indexOf("guvenlik") >= 0 || l.indexOf("asayis") >= 0 || l.indexOf("security") >= 0) return "Guvenlik";
    if (l.indexOf("ekonomi") >= 0 || l.indexOf("ticaret") >= 0 || l.indexOf("economy") >= 0) return "Ekonomi";
    if (l.indexOf("etkinlik") >= 0 || l.indexOf("event") >= 0 || l.indexOf("festival") >= 0) return "Etkinlik";
    return "Sistem";
}
```
