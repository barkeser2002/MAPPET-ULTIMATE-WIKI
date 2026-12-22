# thanosay.js — main() (satır 741)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!yetki(c, p)) return;

    var M = moonGet(String(p.getUniqueId()));

    if (!M) { var r = summon(c, p); if (!r.ok) say(p, r); return; }

    if (M.ph === "hold") { var r2 = throwMoon(c, p); if (!r2.ok) say(p, r2); return; }

    if (M.ph === "pull") abar(p, mappet.style("light_purple") + "Ay iniyor, birazdan f\u0131rlatabilirsin...");
}
```
