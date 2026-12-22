# IScriptNpc.follow

[← IScriptNpc](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void follow(String target)
```

NPC'nin izleyeceği hedefi değiştirir: oyuncu adı ya da `"@r"`; boş metin izlemeyi bıraktırır.

Yalnızca paneldeki durumunda izleme zaten ayarlı NPC'de hemen işler. İzlemeyen bir NPC'de değer kaydedilir ama izleme, NPC yeniden yüklenince başlar. Hemen başlatmak için örnekteki gibi NBT üzerinden ver (kod incelemesine göre; oyunda denenmedi).

## Örnek

```javascript
function main(c)
{
    var npc = c.getObject();

    if (!npc || !npc.isNPC()) return;

    var nbt = npc.getFullData();

    nbt.getCompound("State").setString("Follow", c.getSubject().getName());
    npc.setFullData(nbt);
}

// İzlemesi zaten açık NPC için: npc.follow("OyuncuAdi")
```
