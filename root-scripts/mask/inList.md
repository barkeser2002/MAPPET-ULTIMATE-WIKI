# mask.js — inList() (satır 161)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function inList(list, name)
{
    var low = String(name).toLowerCase();

    for (var i = 0; i < list.length; i++)
    {
        if (String(list[i]).toLowerCase() === low) return true;
    }

    return false;
}
```
