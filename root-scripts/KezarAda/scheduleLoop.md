# KezarAda.js — scheduleLoop() (satır 212)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function scheduleLoop(c, runId)
{
    try
    {
        c.scheduleScript(LOOP_INTERVAL, function(ctx)
        {
            ritualLoop(ctx, runId);
        });
    }
    catch (e) {}
}
```
