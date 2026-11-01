# 3NPC.js — startLoop() (satır 481)

[← 3NPC.js](index.md) · [← Master](../../wiki.md)

```javascript
function startLoop(c)
{
    if (mappet.get("nano_loop_running")) return;
    mappet.set("nano_loop_running", true);
    c.scheduleScript(LOOP_TICKS, function(ctx) { loop(ctx); });
}
```
