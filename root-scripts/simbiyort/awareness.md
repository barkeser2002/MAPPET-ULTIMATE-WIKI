# simbiyort.js — awareness() (satır 670)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  YAKINDAKİLER HİSSEDER
// ---------------------------------------------------------------------
function awareness(host, sName, hot)
{
    var sel = "@a[r=" + (hot ? 16 : 10) + ",name=!" + host.getName() + ",name=!" + sName + "]";
    var text = hot
        ? '{"text":"Gözleri kızıl parlıyor... o artık kendisi değil!","color":"dark_red","bold":true}'
        : '{"text":"Havada ağır, karanlık bir his var...","color":"dark_purple","italic":true}';

    actionbar(host, sel, text);
    host.executeCommand("playsound minecraft:entity.wither.ambient hostile " + sel + " ~ ~ ~ 0.25 0.5");
}
```
