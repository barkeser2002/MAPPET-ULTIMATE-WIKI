# deneme1.js — main() (satır 5)

[← deneme1.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c)
{
    var o = c.getSubject();
    var h = bul(c, o);

    if (!h)
    {
        o.send("§eBakışınızda Kimse Saptanamadı (" + MENZIL + " Blok Içerisinde)");
        return;
    }

    var n = h.getName();
    o.executeCommand("mp event trigger " + n + " VoidlarSpine");
    o.executeCommand("execute " + n + " ~ ~ ~ /warp " + WARP + " @p");
}
```
