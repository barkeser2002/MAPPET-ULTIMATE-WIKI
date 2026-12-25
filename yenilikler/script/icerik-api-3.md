# Script'ten event, arayüz ve tetik oluşturma

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/10 · [önceki](icerik-api-2.md) · [sonraki](icerik-api-4.md)

## İçerik kaydetme

Altı içerik türü de aynı metotları kullanır; hepsi [IMappetContent](../../api/IMappetContent/index.md) nesnesi verir. Ad, paneldeki addır: `klasör/ad`, uzantı yazılmaz.

```javascript
var events = c.getServer().getEvents();

events.createFolder("gorev");
events.set("gorev/basla", mappet.createEventBuilder().command("/say Başladı"));
if (!events.has("gorev/yedek")) events.copy("gorev/basla", "gorev/yedek");
c.send(events.keys("gorev").size() + " görev eventi var");
```

En çok karıştırılan yerler:

- [`set`](../../api/IMappetContent/set.md) içeriği oluşturur ya da değiştirir. Yeni içerik kayıtlı olanla aynıysa dosyaya dokunmaz ve `false` döner. Kurulum script'inde bunu kullan.
- [`create`](../../api/IMappetContent/create.md) yalnız yeni içerik içindir; ad doluysa hata verir. `copy`, `rename` ve `move` da yeni ad doluysa hata verir; önce `has` ile sor.
- [`get`](../../api/IMappetContent/get.md) verinin kopyasını NBT olarak verir, içerik yoksa `null` döner. Kopyayı değiştirmek kayıtlı içeriği değiştirmez; geri yazmak için `set` çağır.
- [`rename`](../../api/IMappetContent/rename.md) ve [`move`](../../api/IMappetContent/move.md) eski adı kullanan tetikleri güncellemez. Tetikleri de yeni adla yeniden yaz.
- [`delete`](../../api/IMappetContent/delete.md) olmayan içerikte hata vermez, `false` döner.
