# evren.js — facMap() (satır 1255)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function facMap(c)
{
    var m = {}, list = facList(c);

    for (var i = 0; i < list.length; i++) m[list[i].id] = list[i];

    return m;
}
```
