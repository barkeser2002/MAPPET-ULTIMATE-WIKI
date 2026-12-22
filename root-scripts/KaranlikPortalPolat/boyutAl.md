# KaranlikPortalPolat.js — boyutAl() (satır 371)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun bulunduğu boyutun (dünyanın) numarası; okunamazsa null
function boyutAl(p)
{
    try
    {
        return p.getDimension();
    }
    catch (err)
    {
        try
        {
            return p.getWorld().getDimensionId();
        }
        catch (err2)
        {
            return null;
        }
    }
}
```
