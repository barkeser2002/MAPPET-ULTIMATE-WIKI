# DwayneItem.js — npcKonumu() (satır 435)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

```javascript
function npcKonumu(npc, varsayilan)
{
    try
    {
        var k = npc.getPosition();

        return { x: k.x, y: k.y, z: k.z };
    }
    catch (e) { return varsayilan; }
}
```
