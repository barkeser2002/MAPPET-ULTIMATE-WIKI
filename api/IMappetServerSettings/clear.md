# IMappetServerSettings.clear

[← IMappetServerSettings](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int clear()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Scriptlerin **bütün** sunucu ve Forge tetiklerine eklediği adımları siler; kaç adım silindiğini döndürür.

Yalnız kendi scriptinin değil, bütün scriptlerin eklediği adımlar gider. Panelden eklenenler kalır. Tek bir tetik için `getTrigger(ad).clear()` kullan.

## Örnek

```javascript
function main(c)
{
    var sayi = c.getServer().getSettings().clear();

    c.send(sayi + " script adımı silindi.");
}
```
