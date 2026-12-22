# zamantasi.js — ensureLoop() (satır 109)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function ensureLoop(c)
{
    if (!looping)
    {
        looping = true;
        c.scheduleScript("tick", TICK);
    }
}
```
