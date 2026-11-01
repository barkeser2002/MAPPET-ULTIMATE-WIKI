# Ae.js — listSize() (satır 291)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function listSize(list)
{
    if (!list) return 0;

    try
    {
        if (list.size) return list.size();
    }
    catch (e1) {}

    try
    {
        if (list.length !== undefined) return list.length;
    }
    catch (e2) {}

    return 0;
}
```
