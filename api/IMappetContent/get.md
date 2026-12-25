# IMappetContent.get

[← IMappetContent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTCompound get(String id)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

İçeriğin verisini NBT ([INBTCompound](../INBTCompound/index.md)) olarak döndürür; bu adda içerik yoksa `null`.

Gelen veri bir kopyadır. Üzerinde yaptığın değişiklik, `set` ile geri vermeden kaydedilmez. Dosyası bozuk olan içerik hata verir.

## Örnek

```javascript
function main(c)
{
    var huds = c.getServer().getHUDs();
    var hud = huds.get("boss");

    if (!hud) return c.send("boss adlı HUD yok.");

    hud.setByte("Global", 1);
    huds.set("boss", hud);
}
```
