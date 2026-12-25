# Script'ten event, arayüz ve tetik oluşturma

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/10 · [önceki](icerik-api-4.md) · [sonraki](icerik-api-6.md)

### Diyaloglar

Diyalog metnini panelde yazmak daha kolaydır; script tarafı kopyalama, taşıma ve silme için kullanışlıdır.

```javascript
var diyaloglar = c.getServer().getDialogues();

diyaloglar.createFolder("arsiv");

if (diyaloglar.has("satici") && !diyaloglar.has("arsiv/satici"))
{
    diyaloglar.copy("satici", "arsiv/satici");
}
```

## Event ve fonksiyon kurucu

[`mappet.createEventBuilder()`](../../api/IMappetEventBuilder/index.md) adımları yazdığın sırayla çalıştırır. Sonuç sıradan bir event'tir: **Olaylar** panelinde açılır ve düzenlenir. [`mappet.createFunctionBuilder()`](../../api/IMappetFunctionBuilder/index.md) aynı adımlara giriş, çıkış, değişken ve sonuç ekler; ürünü **Fonksiyonlar** panelinde durur.

```javascript
var event = mappet.createEventBuilder()
    .condition("state(\"seviye\", subject) >= 5",
        mappet.createEventBuilder().script("oduller", "ver", {altin: 10}),
        mappet.createEventBuilder().command("/tell @s Seviyen yetmiyor"))
    .timer(20)
    .command("/tell @s Bu satır iki durumda da çalışır");
```
