# MercanRey1.js — detectArchetype() (satır 401)

[← MercanRey1.js](index.md) · [← Master](../../wiki.md)

```javascript
function detectArchetype(text)
{
    for (var i = 0; i < ARCHETYPES.length; i++)
    {
        if (hasAny(text, ARCHETYPES[i].aliases))
        {
            return ARCHETYPES[i];
        }
    }

    return {
        id: "unknown",
        label: "Bilinmeyen sinif",
        tags: [],
        action: "ortami okuyup firsat bekleme",
        counter: "once bilgi cal, sonra olasiligi daralt"
    };
}
```
