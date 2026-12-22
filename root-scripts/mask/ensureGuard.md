# mask.js — ensureGuard() (satır 303)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function ensureGuard(c)
{
    if (nowMs() - gnum(NS + "beat") > 3000)
    {
        mappet.set(NS + "beat", nowMs());
        c.scheduleScript("guard", 5);
    }
}
```
