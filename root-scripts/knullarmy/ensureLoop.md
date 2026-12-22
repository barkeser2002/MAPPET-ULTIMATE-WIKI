# knullarmy.js — ensureLoop() (satır 92)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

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
