# knullarmy.js — snd() (satır 156)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
function snd(e, sound, vol, pitch, radius)
{
    e.executeCommand("playsound minecraft:" + sound + " hostile @a[r=" + radius + "] ~ ~ ~ " + vol + " " + pitch);
}
```
