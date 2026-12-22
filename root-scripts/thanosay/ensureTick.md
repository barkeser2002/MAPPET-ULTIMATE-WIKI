# thanosay.js — ensureTick() (satır 177)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function ensureTick(c)
{
    if (nowMs() - gnum(NS + "beat") > 3000)
    {
        mappet.set(NS + "beat", nowMs());
        c.scheduleScript("tick", 1);
    }
}
```
