# Ae.js — safeCancel() (satır 235)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function safeCancel(c)
{
    try
    {
        if (c.cancel) c.cancel();
    }
    catch (e) {}
}
```
