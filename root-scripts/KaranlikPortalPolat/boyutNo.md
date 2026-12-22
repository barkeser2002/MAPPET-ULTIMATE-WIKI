# KaranlikPortalPolat.js — boyutNo() (satır 709)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function boyutNo(e)
{
    try
    {
        return e.getDimension();
    }
    catch (err)
    {
        return null;
    }
}
```
