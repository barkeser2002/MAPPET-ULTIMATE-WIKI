# eldrixkorku.js — kilitUygula() (satır 1590)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function kilitUygula(h, konum, kamera)
{
    h.getStates().setNumber(K_DONMA, 1);

    if (konum)
    {
        var p = h.getPosition();

        h.lockPosition(Number(p.x), Number(p.y), Number(p.z));
    }

    if (kamera)
    {
        var r = h.getRotations();

        h.lockRotation(Number(r.y), Number(r.x), Number(r.z));
    }
}
```
