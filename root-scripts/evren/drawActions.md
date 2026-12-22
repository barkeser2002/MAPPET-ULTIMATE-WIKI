# evren.js — drawActions() (satır 1528)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawActions(pen, acts)
{
    for (var k = 0; k < acts.length; k++)
    {
        pen.face(acts[k].label, PX, ACT_Y + k * 20, PW2, 18, acts[k].style, !acts[k].ok);
    }
}
```
