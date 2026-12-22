# IScriptEntity.getDimension

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getDimension()
```

Bulunduğu boyutun numarasını döndürür: 0 normal dünya, -1 Nether, 1 End.

## Örnek

```javascript
function main(c)
{
    if (c.getSubject().getDimension() === -1) c.getSubject().send("Nether'dasın!");
}
```
