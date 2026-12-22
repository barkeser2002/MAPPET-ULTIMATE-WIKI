# teknolojiamasyali.js — psSelf() (satır 171)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function psSelf(e, sound, vol, pitch)
{
    e.executeCommand("playsound minecraft:" + sound + " hostile @s ~ ~ ~ " + vol + " " + pitch);
}
```
