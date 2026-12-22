# atari.js — ensureLoop() (satır 741)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- oyun dongusu
function ensureLoop(c, p, s)
{
    if (s.ph !== "ready" && s.ph !== "play") return;

    var name = String(p.getName());
    var now = p.getWorld().getTotalTime();

    // dongu 4 tick'ten uzun suredir calismiyorsa yeniden baslat
    if (now - gnum("br.beat." + name) > 4)
    {
        c.setValue("brName", name);
        mappet.set("br.beat." + name, now);
        c.scheduleScript("tick", 1);
    }
}
```
