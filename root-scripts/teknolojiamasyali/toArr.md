# teknolojiamasyali.js — toArr() (satır 83)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  YARDIMCILAR
// ---------------------------------------------------------------------
function toArr(l)
{
    var a = [];
    if (l === null || l === undefined) return a;
    if (l.length !== undefined) { for (var i = 0; i < l.length; i++) a.push(l[i]); }
    else { for (var j = 0; j < l.size(); j++) a.push(l.get(j)); }
    return a;
}
```
