# IScriptServer.getEntity

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptEntity getEntity(String uuid)
```

Varlığı benzersiz kimliğiyle (UUID) bulur. State'te saklanan `getUniqueId()` değerinden varlığa dönmek için kullanılır; varlık yüklü değilse `null` döner.

Metin geçerli bir UUID değilse hata oluşur; boş state değerini önce denetle.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();
    var id = s.getStates().getString("hedef");
    var hedef = id ? c.getServer().getEntity(id) : null;

    if (hedef) s.send("Hedef: " + hedef.getName());
}
```

Ayrıca bak: [IScriptEntity](../IScriptEntity/index.md)
