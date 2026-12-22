# athenaarena.js — ensureWatch() (satır 1319)

[← athenaarena.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- canli yenileme
function ensureWatch(c, p)
{
    var name = String(p.getName());
    var now = p.getWorld().getTotalTime();

    if (now - gnum(NS + "wbeat." + name) > 60)
    {
        c.setValue("arName", name);
        mappet.set(NS + "wbeat." + name, now);
        c.scheduleScript("watch", 20);
    }
}
```
