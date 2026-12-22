# simbiyotkubbe.js — liste() (satır 67)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
function liste(l)
{
    var a = [];

    if (l === null || l === undefined) return a;

    for (var i = 0; i < l.size(); i++) a.push(l.get(i));

    return a;
}
```
