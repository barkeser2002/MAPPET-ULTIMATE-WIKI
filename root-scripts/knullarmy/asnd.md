# knullarmy.js — asnd() (satır 150)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
function asnd(c, sound, x, y, z, vol, pitch)
{
    c.executeCommand("playsound minecraft:" + sound + " hostile @a " + x.toFixed(1) + " " + y.toFixed(1) + " " + z.toFixed(1)
        + " " + vol + " " + pitch);
}
```
