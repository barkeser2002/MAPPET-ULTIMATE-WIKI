# Örnek: Hazine sandığı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](hazine-sandigi-4.md)

## Nasıl çalışır (devam)

- Süre dolduğunda alan yüklü değilse sandığın yeri `rp_hazine_eski` state'ine yazılır, alan yeniden yüklenince kaldırılır. Yeni av bunu beklemez.
- Sandık kaldırılmadan önce boşaltılır, yoksa içindekiler yere saçılırdı. Oyuncular bu sandığa kendi eşyasını koymamalı, silinir.
- Avın durumu sunucu state'indedir. Sunucu yeniden başlayınca sandık ikinci kez dolmaz.

## Geliştirme fikirleri

- Bulan oyuncunun ismi duyurulurken ona ayrıca para ver.
- Sandığın yanında parçacık çıkararak yaklaşan oyuncuya yol göster.
- Süre azaldıkça ikinci bir ipucu duyur.

## İlgili sayfalar

- [Blok okuma ve koyma](../../rehberler/bloklar/blok-okuma-ve-koyma.md)
- [JSON ile veri saklama](../../rehberler/veri-saklama/json-kayit.md)
- [Parçacık temelleri](../../rehberler/efektler/parcacik-temelleri.md)
- [Zamanlı etkinlik](zamanli-etkinlik.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
