# Örnek: İzleme modu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](izleme-modu-3.md)

## Nasıl çalışır (devam)

- `!izle bitir` yetki istemez. Yetkisi izlerken alınan kişiyi `denetle` en geç beş saniyede izleyici modundan çıkarır.
- Script sürekli takip etmez, bir kez ışınlar. İzleyici modunda oyuncuya sol tıklarsan onun gözünden bakarsın.

## Geliştirme fikirleri

- [Rapor listesine](rapor-sistemi.md) "İzle" düğmesi ekle, seçilen oyuncu için aynı işi yap.
- Hedef sunucudan çıkınca izlemeyi `player_logout` tetikleyicisiyle bitir.

## İlgili sayfalar

- [Işınlanma](../../rehberler/hareket/isinlanma.md)
- [JSON kayıt](../../rehberler/veri-saklama/json-kayit.md)
- [Yönetici paneli](yonetici-paneli.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
