# IScriptEntity.getEntityId

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getEntityId()
```

Varlık türünün kimliğini döndürür: `minecraft:zombie`, `minecraft:pig` gibi. Oyuncuda boş metin döner.

## Örnek

```javascript
function main(c)
{
    var e = c.getSubject().rayTrace(16).getEntity();

    if (e && String(e.getEntityId()) === "minecraft:zombie") e.kill();
}
```
