# IMappetContent

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](index-2.md)

Paneldeki bir içerik türünün tamamı: event, fonksiyon, arayüz, HUD, diyalog ya da video. Altı türde de yöntemler aynıdır.

- Ad, paneldeki addır: `klasör/ad`. Uzantı yazılmaz
- Değişiklik hemen kaydedilir, açık panellerde görünür ve Security denetim kaydına `script:AD` adıyla düşer
- İçerik olarak kurucu, `createUI` sonucu, NBT ya da aynı anahtarları taşıyan bir JS nesnesi verilir
- Yanlış ad, olmayan klasör ya da bozuk içerik, nedenini yazan bir hata verir
- İçerik panelde birinin önünde açıksa script onu değiştiremez; hata, kimde açık olduğunu yazar
- Script, içeriğin içine kod metni ekleyemez; kayıtlı bir scriptin adını verir
- Yalnızca sunucunun ana iş parçacığında çalışır; başka bir iş parçacığındaki işi `c.scheduleScript` ile oraya taşı

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu sınıf yoktur.

- Nasıl alınır: `c.getServer().getEvents()`, `getFunctions()`, `getUIs()`, `getHUDs()`, `getDialogues()`, `getVideos()`
- [Tam örnek](_giris.md)
- Ayrıca bak: [Yeni sürüm: içerik API'si](../../yenilikler/script/icerik-api.md)

## Okuma

- [`keys`](keys.md): Bu türdeki bütün adları sıralı liste olarak döndürür
- [`has`](has.md): Bu adda bir içerik var mı, söyler
- [`get`](get.md): İçeriğin verisini NBT olarak döndürür; bu adda içerik yoksa `null`

## Yazma

- [`create`](create.md): Yeni içerik oluşturur
- [`set`](set.md): İçeriği oluşturur; aynı adda içerik varsa onunla değiştirir

## Ad ve silme

- [`copy`](copy.md): İçeriği yeni adla kopyalar
- [`rename`](rename.md): İçeriğin adını değiştirir
- [`move`](move.md): İçeriği adını koruyarak bir klasöre taşır
- [`delete`](delete.md): İçeriği siler
