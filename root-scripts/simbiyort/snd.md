# simbiyort.js — snd() (satır 82)

[← simbiyort.js](index.md) · [← Master](../../wiki.md)

```javascript
function snd(e, sound, vol, pitch, radius)
{
    e.executeCommand("playsound minecraft:" + sound + " hostile @a[r=" + radius + "] ~ ~ ~ " + vol + " " + pitch);
}
```
