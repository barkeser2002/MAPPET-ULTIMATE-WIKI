# codemanbilgisayar.js — temizAd() (satır 313)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function temizAd(s, def) {
    s = trim(str(s)).replace(/[\r\n\t]/g, " ").replace(/[\\\/:*?"<>|]/g, "_").replace(/\s+/g, " ");
    if (s.length > 28) s = s.substring(0, 28);
    s = trim(s);
    return s || def || "Yeni";
}
```
