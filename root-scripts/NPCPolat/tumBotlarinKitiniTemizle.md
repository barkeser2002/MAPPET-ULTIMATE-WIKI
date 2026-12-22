# NPCPolat.js — tumBotlarinKitiniTemizle() (satır 2176)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yaşayan tüm botların elini ve zırhını boşaltır
function tumBotlarinKitiniTemizle(c)
{
    var bots = getBots(c);

    for (var i = 0; i < bots.length; i++)
    {
        try { bots[i].setMainItem(mappet.createItem("minecraft:air")); } catch (err) {}
        try { bots[i].clearArmor(); } catch (err) {}
    }
}
```
