# zamankontrol.js — hareketli() (satır 699)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function hareketli(e)
{
    try
    {
        var m = e.getMotion();

        return (m.x * m.x + m.y * m.y + m.z * m.z) > 0.0004;
    }
    catch (err) { return false; }
}
```
