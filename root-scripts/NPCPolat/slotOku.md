# NPCPolat.js — slotOku() (satır 2076)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bir slotun kayıtlı SNBT metnini döndürür ("" = kayıtlı yok)
function slotOku(player, key)
{
    var v = String(player.getStates().getString(key));

    if (v === "null" || v === "undefined") return "";

    return v;
}
```
