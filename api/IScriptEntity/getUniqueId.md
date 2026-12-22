# IScriptEntity.getUniqueId

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getUniqueId()
```

Varlığın değişmeyen benzersiz kimliğini (UUID) metin olarak döndürür. Varlığı state'te saklamak ve komutta hedeflemek için uygundur.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();
    var hedef = s.rayTrace(32).getEntity();

    if (hedef) s.getStates().setString("hedef", hedef.getUniqueId());
}
```
