# Darklord.js — addDomainPlan() (satır 2290)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function addDomainPlan(plan, seen, x, y, z, kind, phase)
{
    var key = blockKey(x, y, z);
    if (seen[key]) return;

    seen[key] = true;
    plan.push({ x: x, y: y, z: z, kind: kind, p: phase });
}
```
