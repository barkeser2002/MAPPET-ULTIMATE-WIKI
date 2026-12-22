# zamankontrol.js — gecmisKare() (satır 516)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function gecmisKare(uuid)
{
    var meta = depo().get("h").get(uuid);

    return (meta === null || meta === undefined) ? 0 : (meta[1] | 0);
}
```
