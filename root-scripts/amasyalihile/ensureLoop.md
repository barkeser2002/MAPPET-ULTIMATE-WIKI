# amasyalihile.js — ensureLoop() (satır 260)

[← amasyalihile.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- ana dongu
function ensureLoop(c, p)
{
    var name = p.getName();
    var now = p.getWorld().getTotalTime();

    if (!anyOn(p.getStates())) return;

    // dongu 4 tick'ten uzun suredir calismiyorsa yeniden baslat
    if (now - gnum("hx.beat." + name) > 4)
    {
        c.setValue("hxName", name);
        mappet.set("hx.beat." + name, now);
        c.scheduleScript("tick", 1);
    }
}
```
