# doom.js — cekirdekNbt() (satır 2590)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Doom Cekirdegi: tus olmadan mod ac / kapa ---
function cekirdekNbt()
{
    var m = ikonMorph("amblem.png");
    var t = tetikNbt("cekirdekEsya", "");

    return '{id:"mappet:custom_item",Count:1b,Damage:0s,tag:{DoomCekirdek:1b,HideFlags:63,display:{Name:' +
        snbtYazi("\u00a72\u00a7lDoom Cekirdegi") + ",Lore:[" + snbtYazi("\u00a77Sag tik: Doom modunu ac / kapa") + "," +
        snbtYazi("\u00a77SHIFT + sag tik: ayar paneli") + "]},ScriptedItem:{DisplayMorph:" + m + ",InventoryMorph:" + m +
        ",UseInventoryMorph:1b,InteractWithAir:" + t + ",InteractWithBlock:" + t + "}}}";
}
```
