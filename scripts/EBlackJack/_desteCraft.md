# EBlackJack.js — _desteCraft() (satır 19)

[← EBlackJack.js](index.md) · [← Master](../../wiki.md)

```javascript
function _desteCraft()
{
    var deste = [];
    for (var s = 0; s < 4; s++)
        for (var d = 0; d < 13; d++)
            deste.push(s * 13 + d);
    return deste;
}
```
