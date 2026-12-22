# IScriptTileEntity.isInvalid

[← IScriptTileEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isInvalid()
```

Tile entity artık geçersiz mi (blok kırılmış ya da değiştirilmiş), söyler. Chunk yalnızca boşaltıldıysa `false` kalabilir; uzun süre saklamak yerine `getTileEntity` ile yeniden al.

## Örnek

```javascript
function main(c)
{
    var te = c.getWorld().getTileEntity(100, 64, 200);

    c.scheduleScript(100, function (c)
    {
        if (!te || te.isInvalid()) c.getSubject().send("Blok artık yok.");
    });
}
```
