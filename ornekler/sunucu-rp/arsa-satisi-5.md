# Örnek: Arsa satışı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](arsa-satisi-4.md)

## Nasıl çalışır (devam)

- Sahip UUID ile, ortaklar küçük harfli adla tutulur. Ortak o an oyunda olmasa da eklenebilir ama adını değiştirirse yeniden eklenmelidir.
- Korunan yalnız blok kırma ve koymadır. Sandıklar, kapılar ve kova ile dökülen lav için arsaya bir de [bölge koruma](bolge-koruma.md) kur. O zaman sahibini ve ortaklarını bölgeye de üye yapman gerekir.

## Geliştirme fikirleri

- Haftalık kira al, ödenmezse arsayı boşalt.
- `!arsa devret <oyuncu> <fiyat>` ile oyuncular arası satış ekle.
- Arsa parasını `rp_kasa` sunucu state'inde topla.

## İlgili sayfalar

- [JSON kayıt](../../rehberler/veri-saklama/json-kayit.md)
- [Bölge koruma](bolge-koruma.md)
- [Anahtarlı kapı](anahtarli-kapi.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
