# Ae.js — nowMillis() (satır 224)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function nowMillis()
{
    try
    {
        return Date.now();
    }
    catch (e) {}

    return new Date().getTime();
}
```
