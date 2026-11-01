# FarawayKick.js — main() (satır 1)

[← FarawayKick.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var source = c.getSubject();

    if (!source)
    {
        return;
    }

    var result = source.rayTrace(32);

    if (!result || !result.isEntity())
    {
        return;
    }

    var target = result.getEntity();

    if (!target || !target.isPlayer())
    {
        return;
    }

    if (target.isSame(source))
    {
        return;
    }

    var n = target.getName();
    c.executeCommand('/kick '+n)
}
```
