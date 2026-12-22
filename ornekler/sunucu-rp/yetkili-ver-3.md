# Örnek: Yetkili verme ve alma

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](yetkili-ver-2.md)

## Ayarlar

- `KAYIT`: listeyi tutan sunucu state'inin adı. Değiştirmen gerekmez.

## Nasıl çalışır

- Yetkiyi belirleyen tek şey oyuncunun kendi `rp_yetkili` state'idir. `KAYIT` yalnız listelemek içindir; oradan ad silmek kimsenin yetkisini almaz.
- Oyuncu state'i yalnız oyuncu çevrimiçiyken değiştirilebilir. Çevrimdışı birinin yetkisini almak için girmesini beklemen gerekir.
- Her yetkili başka yetkililer ekleyip çıkarabilir, yalnız kendi yetkisini alamaz. Her değişiklik sunucu günlüğüne yazılır.

## Geliştirme fikirleri

- `rp_yetkili` için 1 ve 2 gibi seviyeler kullan, `!yetki` komutunu yalnız 2 olana aç.
- Çevrimdışı birinin yetkisini almak için uuid'sini sunucu state'ine yaz, `player_login` tetikleyicisinde `rp_yetkili` değerini sıfırla.

## İlgili sayfalar

- [Yetki kontrolü](../../rehberler/temeller/yetki-kontrolu.md)
- [State temelleri](../../rehberler/veri-saklama/state-temelleri.md)
- [Yönetici paneli](yonetici-paneli.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
