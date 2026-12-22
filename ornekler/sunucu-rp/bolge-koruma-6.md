# Örnek: Bölge koruma

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](bolge-koruma-5.md)

## Nasıl çalışır (devam)

- Kova `block_place` çalıştırmaz, bu yüzden `kova` fonksiyonu bakılan bloğa göre ayrıca denetler. Sınırın hemen dışına dökülen sıvı içeri akabilir, bölgeyi bir iki blok geniş tut.
- TNT, creeper ve piston bir oyuncu olayı değildir, bu script onları durdurmaz. Creeper için `/gamerule mobGriefing false` yaz.

## Geliştirme fikirleri

- Üyeye kendi bölgesinde başkasını üye yapma hakkı ver.
- Bölgeye `pvp` alanı ekle ve `entity_attacked` içinde iptal et.
- `!bolge goster` ile köşelere parçacık çiz.

## İlgili sayfalar

- [Arsa satışı](arsa-satisi.md)
- [Blok günlüğü](blok-gunlugu.md)
- [Tetikleyiciler](../../rehberler/temeller/tetikleyiciler.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
