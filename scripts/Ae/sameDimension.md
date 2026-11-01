# Ae.js — sameDimension() (satır 659)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function sameDimension(a, b)
{
    try
    {
        return !a.getDimension || !b.getDimension || a.getDimension() === b.getDimension();
    }
    catch (e) {}

    return true;
}
```
