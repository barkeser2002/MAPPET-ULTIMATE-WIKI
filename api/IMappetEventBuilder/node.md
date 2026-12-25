# IMappetEventBuilder.node

[← IMappetEventBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetEventBuilder node(String type, Object data)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Kendi yöntemi olmayan düğüm türünü ekler; örneğin `voice_audio`. Veri, düğümün kayıtlı NBT alanlarını taşıyan JS nesnesi ya da NBT'dir.

- Event türleri: `command`, `comment`, `condition`, `switch`, `timer`, `trigger`, `cancel`, `voice_audio`. Fonksiyon kurucuda daha çok tür vardır
- Düğümden sonra yalnız sıradaki adım gelir. `switch` düğümünün kolları buradan bağlanamaz; kollara ayırmak için `condition` kullan
- Tanınmayan tür ya da alan hata verir; hata geçerli olanları sayar
- Yalnız değiştirdiğin alanları yaz: boş metin, `false` ya da varsayılan değer yazmak da hata verebilir
- Düğümün alanlarını görmek için panelde yapılmış bir eventi `getEvents().get(ad)` ile oku

Tetiklerdeki bütün adımlar için `trigger` daha kolaydır.

## Örnek

```javascript
function main(c)
{
    c.getServer().getEvents().set("anons", mappet.createEventBuilder()
        .command("/say Anons başlıyor")
        .node("voice_audio", {Audio: "anons", Target: 0})); // 0 = herkese çalar
}
```
