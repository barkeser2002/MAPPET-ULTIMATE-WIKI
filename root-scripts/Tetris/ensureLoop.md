# Tetris.js — ensureLoop() (satır 882)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- oyun dongusu
function ensureLoop(c, p, s)
{
    if (s.ph !== "play" && s.ph !== "clear") return;

    var name = String(p.getName());
    var now = p.getWorld().getTotalTime();

    // dongu 2 donguden uzun suredir calismiyorsa yeniden baslat
    if (now - gnum("tt.beat." + name) > LOOP * 2)
    {
        c.setValue("ttName", name);
        mappet.set("tt.beat." + name, now);
        c.scheduleScript("tick", LOOP);
    }
}
```
