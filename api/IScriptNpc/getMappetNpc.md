# IScriptNpc.getMappetNpc

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
EntityNpc getMappetNpc()
```

Ham `EntityNpc` nesnesini döndürür. Mappet'in iç sınıfıdır ve sürümler arasında değişebilir.

## Örnek

```javascript
function main(c)
{
    var npc = c.getObject();

    if (npc && npc.isNPC()) print(mappet.dump(npc.getMappetNpc()));
}
```
