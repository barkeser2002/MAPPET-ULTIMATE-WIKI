# MercanRey2.js — detectLore() (satır 467)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function detectLore(text)
{
    for (var i = 0; i < LORE.length; i++)
    {
        if (hasAny(text, LORE[i].aliases))
        {
            return LORE[i];
        }
    }

    return {
        id: "unknown",
        className: "Bilinmeyen efsane/oyuncu",
        group: "Bilinmeyen",
        will: "bilinmiyor",
        playerData: true,
        tags: [],
        enemies: [],
        access: [],
        weakness: "once daha fazla gozlem gerekli",
        plan: "bilgi toplamadan mat kurma"
    };
}
```
