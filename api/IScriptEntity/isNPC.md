# IScriptEntity.isNPC

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isNPC()
```

Varlık Mappet NPC'si mi, söyler.

`isNpc()` aynı işi yapan eski addır ve kullanımdan kaldırılmıştır; yeni scriptte `isNPC()` yaz.

## Örnek

```javascript
function main(c)
{
    var o = c.getObject();

    if (o && o.isNPC()) c.send("NPC kimliği: " + o.getNpcId());
}
```
