# IScriptPlayer.getMinecraftPlayer

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
EntityPlayerMP getMinecraftPlayer()
```

Ham Minecraft oyuncu nesnesini (`EntityPlayerMP`) döndürür. Yöntem adları karışıktır (SRG).

## Örnek

```javascript
function main(c)
{
    var ham = c.getSubject().getMinecraftPlayer();

    // field_71071_by: envanter
    print(ham.field_71071_by);
}
```

Ayrıca bak: [Java sınıfları ve oyun nesneleri](../../rehberler/java/index.md)
