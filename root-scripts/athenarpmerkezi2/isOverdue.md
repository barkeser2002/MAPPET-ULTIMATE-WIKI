# athenarpmerkezi2.js — isOverdue() (satır 845)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function isOverdue(t)
{
    if (t.st !== "open") return false;

    var limit = (t.pr === "urgent" ? CFG.slaUrgentHours : CFG.slaOpenHours) * HOUR;

    return nowMs() - t.c > limit;
}
```
