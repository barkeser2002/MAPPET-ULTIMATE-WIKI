# IMappetEventBuilder.toNBT

[← IMappetEventBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTCompound toNBT()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Kurulan eventi NBT ([INBTCompound](../INBTCompound/index.md)) olarak döndürür. İçeriği kaydetmeden görmek için kullanılır; `set` ve `create` kurucuyu doğrudan da kabul eder.

Hiç adım eklenmemiş kurucuda hata verir.

## Örnek

```javascript
function main(c)
{
    var nbt = mappet.createEventBuilder()
        .command("/say Merhaba")
        .toNBT();

    mappet.getLogger().info(nbt.stringify());
}
```
