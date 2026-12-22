# SyntaxCollapse.js — geriKoy() (satır 62)

[← SyntaxCollapse.js](index.md) · [← Master](../../wiki.md)

```javascript
function geriKoy(c, kayit)
{
    c.scheduleScript(GERI_GELME, function (ctx)
    {
        var w = ctx.getWorld();

        for (var i = 0; i < kayit.length; i++)
        {
            var b = kayit[i];

            w.setBlock(mappet.createBlockState(b.id, b.meta), b.x, b.y, b.z);
        }
    });
}
```
