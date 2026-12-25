# Rehber: Event'i scriptle oluştur

[← İçeriği scriptle kurma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](event-olusturma-3.md) · [sonraki](event-olusturma-5.md)

Komutun içine değer koymak için `${ad}` yaz. Oyuncunun adı ve gönderdiğin veriler böyle kullanılır:

```javascript
c.getServer().getEvents().set("duyuru", mappet.createEventBuilder()
    .command("/say ${player_name} sunucuya girdi"));
```

Oyuncunun kendi yazdığı metni (sohbet mesajı gibi) komutun içine koyma; onu scriptte işle.

## Fonksiyon kurucu

`mappet.createFunctionBuilder()` paneldeki görsel fonksiyonları oluşturur. Event kurucunun bütün adımlarını bilir; ek olarak giriş, çıkış, değişken ve sonuç tanımlar.

```javascript
function main(c)
{
    c.getServer().getFunctions().set("puan", mappet.createFunctionBuilder()
        .description("Seviyeye göre puan")
        .inputs("seviye")
        .setVariable("taban", "seviye * 10")
        .returnValue("taban + 5"));

    c.send("Puan: " + c.executeFunction("puan", "{seviye: 4}"));    // 45
}
```

- `returnValue` son adım olmalıdır.
- `c.executeFunction` veriyi nesne olarak değil, metin olarak alır: `"{seviye: 4}"`. Değişken bir sayı için `"{seviye: " + sayi + "}"` yaz.
- `c.executeFunction` ile çağrılan fonksiyondaki komutlar sunucu adına çalışır; `@s` oyuncuyu bulmaz.
- Metotlar: [IMappetFunctionBuilder](../../api/IMappetFunctionBuilder/index.md).
