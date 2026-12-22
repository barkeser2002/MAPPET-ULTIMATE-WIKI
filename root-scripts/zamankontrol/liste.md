# zamankontrol.js — liste() (satır 170)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function liste(l)
{
    var a = [];

    try { for (var i = 0; i < l.size(); i++) a.push(l.get(i)); } catch (err) {}

    return a;
}
```
