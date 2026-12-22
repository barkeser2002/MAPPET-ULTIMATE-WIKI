# Örnek: Zamanlı etkinlik

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](zamanli-etkinlik-3.md)

## Nasıl çalışır

- Başka bir script etkinliği `c.getServer().getStates().getNumber("etkinlik_cift") === 1` ile okur.
- Açık ya da kapalı bilgisi state'te durduğu için sunucu etkinlik sırasında yeniden başlarsa duyuru yinelenmez. Sunucu kapalıyken biten etkinlik açılışta kapatılır.
- `konum` haftanın dakikasıyla hesap yapar. `23:30` ile `01:00` arası gibi gece yarısını aşan etkinlikler de çalışır; `gunler` başladığı gündür.

## Geliştirme fikirleri

- [Meslek kazancı](meslek-kazanci.md) scriptinde `etkinlik_cift` 1 iken ödenen parayı ikiyle çarp.
- Etkinlik başlayınca arenaya ışınlayan tıklanabilir bir satır gönder.

## İlgili sayfalar

- [State temelleri](../../rehberler/veri-saklama/state-temelleri.md)
- [Tetikleyiciler](../../rehberler/temeller/tetikleyiciler.md)
- [Hazine sandığı](hazine-sandigi.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
