# IScriptNpc.follow

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void follow(String target)
```

NPC'nin izleyeceği hedefi değiştirir: oyuncu adı ya da `"@r"`; boş metin izlemeyi bıraktırır.

Değişiklik hemen işler.

**Not:** Mappet 1.3.21'den eski sürümlerde, izlemeyen bir NPC'de değer kaydedilir ama izleme NPC yeniden yüklenince başlar. Orada hemen başlatmak için `getFullData()` ile aldığın NBT'de `State` içindeki `Follow` alanını değiştirip `setFullData(...)` ile geri ver.

## Örnek

```javascript
function main(c)
{
    var npc = c.getObject();

    if (npc && npc.isNPC()) npc.follow(c.getSubject().getName());
}
```
