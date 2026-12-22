# IScriptEvent.getObject

[← IScriptEvent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptEntity getObject()
```

Olayın ikinci varlığını döndürür; yoksa `null`. Örneğin hasar ve ölüm olaylarında karşı taraftır.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();
    var diger = c.getObject();

    if (diger && s.isPlayer()) s.send("Karşı taraf: " + diger.getName());
}
```

Ayrıca bak: [IScriptEntity](../IScriptEntity/index.md)
