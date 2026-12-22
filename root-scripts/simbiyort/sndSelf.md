# simbiyort.js — sndSelf() (satır 87)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
function sndSelf(e, sound, vol, pitch)
{
    e.executeCommand("playsound minecraft:" + sound + " ambient @s ~ ~ ~ " + vol + " " + pitch);
}
```
