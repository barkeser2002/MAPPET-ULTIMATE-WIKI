# trol.js — sekmeBul() (satır 136)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
function sekmeBul(id)
{
    for (var i = 0; i < SEKMELER.length; i++)
    {
        if (SEKMELER[i].id === id) return SEKMELER[i];
    }

    return SEKMELER[0];
}
```
