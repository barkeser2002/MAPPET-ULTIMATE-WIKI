# Örnek: Susturma ve uyarı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](susturma-uyari-4.md)

## Ayarlar

- `UYARI_SINIRI`: kaçıncı uyarının otomatik susturma getireceği.
- `OTOMATIK_DK`: otomatik susturmanın süresi, dakika.
- `SICIL_BOYU`: oyuncu başına saklanan kayıt sayısı.

## Nasıl çalışır

- `rp_sus` susturmanın bittiği anı tutar, kalan süreyi değil. Süre oyuncu çevrimdışıyken de işler ve çıkıp girmek cezayı kaldırmaz.
- Susturulan oyuncu `!para` gibi komutları kullanabilir, çünkü bu komutları kendi scriptleri iptal eder ve zincir orada durur. `!ooc` ya da uydurma bir `!selam` ise zincirin sonuna ulaşır ve `son` onu keser. İkinci bloğu eklemezsen susturulan oyuncu bu yolla konuşur.
- Üçüncü uyarı geldiğinde daha uzun bir susturma sürüyorsa o korunur.

## Geliştirme fikirleri

- `/tell` ve `/me` sohbet tetikleyicisine uğramaz; [player_command](../../yenilikler/script/player-command.md) tetikleyicisinde `rp_sus` değerine bakıp onları da iptal et.
- Sicili sohbet yerine menüde listele, kayıtları sayfa sayfa göster.

## İlgili sayfalar

- [Bekleme süresi](../../rehberler/zamanlama/bekleme-suresi.md)
- [Liste ve geçmiş](../../rehberler/veri-saklama/liste-ve-gecmis.md)
- [Sohbet filtresi](sohbet-filtresi.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
