# IMappetContent.set

[← IMappetContent](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean set(String id, Object content)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

İçeriği oluşturur; aynı adda içerik varsa onunla değiştirir. Bir şey yazıldıysa `true` döner.

Yeni içerik kayıtlı olanla aynıysa hiçbir şey yazmaz ve `false` döner. Bu yüzden kurulum scripti her sunucu açılışında çalışabilir.

- `createEventBuilder` sonucu eventlere ya da fonksiyonlara, `createFunctionBuilder` sonucu yalnız fonksiyonlara kaydedilir
- `createUI` sonucu yalnız arayüzlere kaydedilir; bağlı script ve fonksiyon da saklanır
- `createAthenaUI` ile yapılan ekran kaydedilemez
- Tanınmayan alan hata verir; hata geçerli alanları sayar
- Klasör önceden var olmalı

## Örnek

```javascript
function main(c)
{
    var ui = mappet.createUI("market", "tikla").background();

    ui.button("Satın al").id("al").rxy(0.5, 0.5).wh(120, 20).anchor(0.5);

    if (c.getServer().getUIs().set("market", ui))
    {
        c.send("Market arayüzü güncellendi.");
    }
}
```
