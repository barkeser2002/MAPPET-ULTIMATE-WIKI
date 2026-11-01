# Ae.js — listGet() (satır 310)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function listGet(list, index)
{
    try
    {
        if (list.get) return list.get(index);
    }
    catch (e1) {}

    try
    {
        return list[index];
    }
    catch (e2) {}

    return null;
}
```
