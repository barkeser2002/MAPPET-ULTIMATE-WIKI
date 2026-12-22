# zamankontrol.js — handler() (satır 1891)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//   İŞLEM YÖNLENDİRİCİ
// =====================================================================
function handler(c)
{
    try { handlerIc(c); } catch (err) { hataGoster(c, "handler", err); }
}
```
