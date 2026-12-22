# evren.js — facList() (satır 452)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function facList(c)
{
    var idx = facIdx(c), out = [];

    for (var i = 0; i < idx.length; i++)
    {
        var f = facGet(c, idx[i]);

        if (f) out.push(f);
    }

    return out;
}
```
