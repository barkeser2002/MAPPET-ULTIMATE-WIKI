# simbiyort.js — buffs() (satır 653)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  GÜÇLER
// ---------------------------------------------------------------------
function buffs(host, mode, rage)
{
    var lv = rage ? 2 : (mode === 1 ? 1 : 0);

    host.executeCommand("effect @s speed 3 " + lv + " true");
    host.executeCommand("effect @s strength 3 " + lv + " true");

    if (mode === 1 || rage)
    {
        host.executeCommand("effect @s resistance 3 1 true");
        host.executeCommand("effect @s jump_boost 3 1 true");
    }
}
```
