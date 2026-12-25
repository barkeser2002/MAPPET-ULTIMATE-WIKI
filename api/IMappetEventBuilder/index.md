# IMappetEventBuilder

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Eventi adım adım kuran nesne. Adımlar yazdığın sırayla çalışır.

- Sonuç sıradan bir eventtir: panelde açılır ve düzenlenir
- Kurmak onu çalıştırmaz ve kaydetmez. `getEvents().set(ad, kurucu)` ile kaydet, sonra bir tetiğe bağla
- Başarısız olan komut, doğru olmayan koşul ve iptal edilen tetik adımı eventi orada durdurur

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu sınıf yoktur.

- Nasıl alınır: `mappet.createEventBuilder()`
- Alt sınıflar: [IMappetFunctionBuilder](../IMappetFunctionBuilder/index.md)
- [Tam örnek](_giris.md)
- Ayrıca bak: [Yeni sürüm: içerik API'si](../../yenilikler/script/icerik-api.md) · [Rehber: event oluşturma](../../rehberler/icerik-kurulumu/event-olusturma.md)

## Çalıştırma

- [`command`](command.md): Komut çalıştıran adım ekler
- [`script`](script.md): Bir scriptin fonksiyonunu çalıştıran adım ekler
- [`event`](event.md): Başka bir eventi çalıştıran adım ekler
- [`dialogue`](dialogue.md): Oyuncuya diyalog açan adım ekler
- [`trigger`](trigger.md): Tetik adımlarından herhangi birini çalıştırır: `state`, `sound`, `item`, `morph` ve diğerleri
- [`node`](node.md): Kendi yöntemi olmayan düğüm türünü ekler; örneğin `voice_audio`

## Akış

- [`timer`](timer.md): Sonraki adımlardan önce bekler. 20 tick bir saniyedir; değer en az 1 olmalı
- [`condition`](condition.md): İfadeye göre devam eder ya da kol seçer
- [`cancel`](cancel.md): Eventi başlatan olayı iptal eder: blok kırma, sohbet mesajı gibi

## Not ve veri

- [`comment`](comment.md): Panelde görünen bir not ekler
- [`toNBT`](toNBT.md): Kurulan eventi NBT olarak döndürür
