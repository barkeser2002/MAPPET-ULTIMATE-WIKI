# codemanskilltree.js — mGen() (satır 816)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function mGen(s) {
    s = String(s === null || s === undefined ? "" : s);
    var t = 0;
    for (var i = 0; i < s.length; i++) {
        var w = HARF[s.charAt(i)];
        t += (w === undefined ? 6 : w);
    }
    return t;
}
```
