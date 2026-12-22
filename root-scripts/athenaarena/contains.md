# athenaarena.js — contains() (satır 84)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
function contains(arr, x)
{
    for (var i = 0; i < arr.length; i++)
    {
        if (arr[i] === x) return true;
    }

    return false;
}
```
