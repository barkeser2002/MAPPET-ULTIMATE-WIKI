# NPCPolat.js — slotVer() (satır 2126)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Eşyayı botun ilgili yerine koyar (ana el / kask / göğüslük / pantolon / bot)
function slotVer(npc, id, item)
{
    if (id === "esya") npc.setMainItem(item);
    else if (id === "kask") npc.setHelmet(item);
    else if (id === "gogus") npc.setChestplate(item);
    else if (id === "bacak") npc.setLeggings(item);
    else if (id === "bot") npc.setBoots(item);
}
```
