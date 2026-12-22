# Sözlük

[← Master](../wiki.md)

Parça 6/16 · [önceki](index-5.md) · [sonraki](index-7.md)

## G

- **Geçici bellek**: `mappet.set` ve `mappet.get` ile kullanılan, sunucu kapanınca silinen depo. Sık okunan ve kalıcı olması gerekmeyen veriler için. Bkz. [geçici bellek](../rehberler/veri-saklama/gecici-bellek.md).
- **Geri çağırma (callback)**: sonra çalışsın diye başka bir çağrıya verilen fonksiyon: `c.scheduleScript(20, function (e) { ... })`. Çalıştığında `var` ile tanımlı değişkenlerin **o anki** değerini görür. Bkz. [hata avı H18](../calismalar/hata-avi/dongude-son-deger.md).
- **Global kütüphane (GlobalLibrary)**: kodu bütün scriptlerin başına eklenen script. Bkz. [ayar dosyası](../rehberler/temeller/ayar-dosyasi.md).
- **Göreli konum**: komutlarda `~` ile yazılan, çalıştıranın yerine göre konum. Arayüzde üst bileşene oranla verilen konum (`rxy`).
- **Grafik katmanı**: `ui.graphics()` ile alınan, üstüne dikdörtgen, renk geçişi, resim ve yazı çizilen bileşen. Bkz. [panel çizimi](../rehberler/grafik/panel-cizimi.md).
- **Günlük (log)**: sunucunun ve scriptlerin mesaj yazdığı dosya. Script `mappet.getLogger().info("...")` ile yazar. Bkz. [hata yakalama](../rehberler/temeller/hata-yakalama.md).
