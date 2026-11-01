# MercanRey2.js — pushUnique() (satır 251)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function pushUnique(list, value)
{
    if (value == null || value === "")
    {
        return;
    }

    for (var i = 0; i < list.length; i++)
    {
        if (list[i] === value)
        {
            return;
        }
    }

    list.push(value);
}
```
