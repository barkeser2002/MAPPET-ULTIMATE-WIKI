# eldrixkorku.js — kardinal() (satır 689)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// En yakın ana yön: [x, z]
function kardinal(yaw)
{
    var k = ((Math.round(yaw / 90) % 4) + 4) % 4;

    return [[0, 1], [-1, 0], [0, -1], [1, 0]][k];
}
```
