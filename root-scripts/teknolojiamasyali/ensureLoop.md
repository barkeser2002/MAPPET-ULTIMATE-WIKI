# teknolojiamasyali.js — ensureLoop() (satır 101)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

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
