# IMappetEventBuilder.script

[← IMappetEventBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetEventBuilder script(String script)
IMappetEventBuilder script(String script, String function)
IMappetEventBuilder script(String script, String function, Object data)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Bir scriptin fonksiyonunu çalıştıran adım ekler. Fonksiyon yazılmazsa `main` çalışır.

- Script kayıtlı olmalı; yoksa kurarken `There is no script "x"` hatası gelir
- `data` içindeki değerler `c.getValue("...")` ile okunur
- `data` değerleri sayı, metin ya da boolean olabilir; boolean 1 ya da 0 olarak gelir. Nesneyi `JSON.stringify` ile metne çevir
- Script burada olayı iptal ederse yalnız bu event durur. Olayın kendisi için `cancel` adımını kullan

## Örnek

```javascript
// "oduller" adıyla kaydet
function main(c)
{
    c.getServer().getEvents().set("odul", mappet.createEventBuilder()
        .script("oduller", "ver", {altin: 10}));
}

function ver(c)
{
    c.getSubject().send("Ödülün: " + c.getValue("altin") + " altın");
}
```
