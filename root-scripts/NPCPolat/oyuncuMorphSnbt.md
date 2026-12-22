# NPCPolat.js — oyuncuMorphSnbt() (satır 2550)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun üzerindeki morph'un tamamını SNBT metni olarak verir (yoksa null)
function oyuncuMorphSnbt(player)
{
    try
    {
        var m = player.getMorph();

        if (m === null || m === undefined) return null;

        var t = String(m.toNBT().toString());

        return (t.length > 2) ? t : null;
    }
    catch (err)
    {
        return null;
    }
}
```
