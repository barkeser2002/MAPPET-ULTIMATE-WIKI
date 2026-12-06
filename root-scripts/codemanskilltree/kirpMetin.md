# codemanskilltree.js — kirpMetin() (satır 825)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function kirpMetin(s, maxW) {
    s = String(s === null || s === undefined ? "" : s);
    if (mGen(s) <= maxW) return s;
    while (s.length > 0 && mGen(s + "..") > maxW) s = s.substring(0, s.length - 1);
    return s + "..";
}
```
