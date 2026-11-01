# MercanRey1.js — pushUnique() (satır 224)

[← MercanRey1.js](index.md) · [← Master](../../wiki.md)

```javascript
function pushUnique(list, value)
{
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
