# eldrixkorku.js — zeminY() (satır 743)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Verilen noktanın altındaki zemini bulur (yoksa aynı y döner)
function zeminY(dunya, x, y, z)
{
    try
    {
        var bx = Math.floor(x), bz = Math.floor(z), by = Math.floor(y);

        for (var k = 2; k >= -8; k--)
        {
            var b = dunya.getBlock(bx, by + k, bz);

            if (!b.isAir() && b.hasCollision(dunya, bx, by + k, bz)) return by + k + 1;
        }
    }
    catch (err) {}

    return y;
}
```
