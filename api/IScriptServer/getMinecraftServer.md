# IScriptServer.getMinecraftServer

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
MinecraftServer getMinecraftServer()
```

Ham Minecraft sunucu nesnesini döndürür. Yöntemleri karışık (SRG) adlarla çağrılır; Mappet API'si yetiyorsa kullanma.

Script güvenlik süzgeci yüzünden `getClass()` gibi yansıma (reflection) çağrıları hata verir.

## Örnek

```javascript
function main(c)
{
    var ham = c.getServer().getMinecraftServer();

    print(ham);
}
```

Ayrıca bak: [Java sınıfları ve oyun nesneleri](../../rehberler/java/index.md)
