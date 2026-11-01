# MercanElArosWorldFade.js — parsePairKey() (satır 349)

[← MercanElArosWorldFade.js](index.md) · [← Master](../../wiki.md)

```javascript
function parsePairKey(key)
{
    var split = String(key).split(">");

    return {
        viewer: split[0],
        target: split[1]
    };
}
```
