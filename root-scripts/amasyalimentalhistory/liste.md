# amasyalimentalhistory.js — liste() (satır 200)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function liste(l)
{
    var a = [];

    try { for (var i = 0; i < l.size(); i++) a.push(l.get(i)); } catch (err) {}

    return a;
}
```
