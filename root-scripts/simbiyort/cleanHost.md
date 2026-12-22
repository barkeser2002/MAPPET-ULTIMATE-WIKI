# simbiyort.js — cleanHost() (satır 289)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
function cleanHost(host)
{
    host.unlockRotation();
    host.executeCommand("effect @s speed 0");
    host.executeCommand("effect @s strength 0");
    host.executeCommand("effect @s resistance 0");
    host.executeCommand("effect @s jump_boost 0");
}
```
