# zihintasi.js — liste() (satır 80)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function liste(l)
{
    var a = [];

    if (l === null || l === undefined) return a;

    for (var i = 0; i < l.size(); i++) a.push(l.get(i));

    return a;
}
```
