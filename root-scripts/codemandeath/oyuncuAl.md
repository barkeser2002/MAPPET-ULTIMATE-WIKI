# codemandeath.js — oyuncuAl() (satır 53)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  YARDIMCILAR
// =====================================================================
function oyuncuAl(c) {
    try {
        var s = c.getSubject();
        if (s && s.isPlayer()) return s;
    } catch (e) {}
    return null;
}
```
