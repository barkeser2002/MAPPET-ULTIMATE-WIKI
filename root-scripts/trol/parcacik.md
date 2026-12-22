# trol.js — parcacik() (satır 235)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
function parcacik(c, q, ad, tip, dx, dy, dz, hiz, adet, yukseklik)
{
    var pp = q.getPosition();

    c.executeCommand("/particle " + tip + " " + pp.x.toFixed(2) + " " + (pp.y + yukseklik).toFixed(2) + " " + pp.z.toFixed(2)
        + " " + dx + " " + dy + " " + dz + " " + hiz + " " + adet + " force");
}
```
