# sonsuzlukeldiveni.js — liste() (satır 98)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function liste(l)
{
    var a = [];

    if (l === null || l === undefined) return a;

    for (var i = 0; i < l.size(); i++) a.push(l.get(i));

    return a;
}
```
