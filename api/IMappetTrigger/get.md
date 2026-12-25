# IMappetTrigger.get

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTCompound get(String key)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Bu `key` ile eklenmiş adımın kopyasını NBT olarak döndürür; yoksa `null`.

Kopyayı değiştirmek adımı değiştirmez, bunun için `update` kullan.

## Örnek

```javascript
function main(c)
{
    var adim = c.getServer().getSettings().getTrigger("player_login").get("selam");

    if (adim) c.send(adim.getString("Type") + ": " + adim.stringify());
}
```

Ayrıca bak: [INBTCompound](../INBTCompound/index.md)
