# IScriptFactory.getMappetEntity

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptEntity getMappetEntity(Entity minecraftEntity)
```

Ham Minecraft varlığını Mappet varlığına çevirir. `Java.type` ile ya da ham nesnelerle çalışırken geri dönmek için kullanılır.

## Örnek

```javascript
function main(c)
{
    var ham = c.getSubject().getMinecraftEntity();
    var varlik = mappet.getMappetEntity(ham);

    c.send(varlik.getName());
}
```

Ayrıca bak: [IScriptEntity](../IScriptEntity/index.md)
