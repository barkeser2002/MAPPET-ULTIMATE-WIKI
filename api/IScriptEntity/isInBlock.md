# IScriptEntity.isInBlock

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isInBlock(int x, int y, int z)
```

Verilen bloğun içinde mi durduğunu söyler. Kapı, portal ve basınç alanı denetimi için kullanılır.

## Örnek

```javascript
function main(c)
{
    if (c.getSubject().isInBlock(100, 64, 200)) c.getSubject().setPosition(0.5, 80, 0.5);
}
```
