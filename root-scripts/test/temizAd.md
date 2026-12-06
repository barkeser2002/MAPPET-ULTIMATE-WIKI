# test.js — temizAd() (satır 2316)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function temizAd(s, def) {
    s = trim(String(s === null || s === undefined ? "" : s));
    s = s.replace(/[\r\n\t]/g, " ");
    s = s.replace(/[\\\/:*?"<>|]/g, "_");
    s = s.replace(/\s+/g, " ");
    if (s.length > 28) s = s.substring(0, 28);
    s = trim(s);
    if (!s) s = def || "Yeni";
    return s;
}
```
