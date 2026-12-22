# IScriptWorld.getDimensionId

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getDimensionId()
```

Dünyanın boyut numarasını döndürür: 0 normal dünya, -1 Nether, 1 End.

## Örnek

```javascript
function main(c)
{
    print(c.getWorld().getDimensionId());
}
```
