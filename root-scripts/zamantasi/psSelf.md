# zamantasi.js — psSelf() (satır 190)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function psSelf(e, sound, vol, pitch)
{
    e.executeCommand("playsound minecraft:" + sound + " hostile @s ~ ~ ~ " + vol + " " + pitch);
}
```
