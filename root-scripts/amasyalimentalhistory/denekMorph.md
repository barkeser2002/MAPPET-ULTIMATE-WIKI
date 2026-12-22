# amasyalimentalhistory.js — denekMorph() (satır 902)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function denekMorph(h)
{
    try
    {
        var m = h.getMorph();

        if (m !== null && m !== undefined) return m;

        if (h.isPlayer()) return mappet.createMorph('{Name:"blockbuster.fred",Skin:"' + h.getSkin() + '"}');
    }
    catch (err) {}

    return null;
}
```
