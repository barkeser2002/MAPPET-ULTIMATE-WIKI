# Rehber: Video ekranı ve sinema

[← Video ve sinema](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](video-ekrani-ve-sinema-3.md)

## Ayarlar

Sunucu ayarları McLib ayar ekranında Mappet'in altındadır.

| Ayar | Varsayılan | Anlamı |
| --- | --- | --- |
| `cinema.enabled` | açık | **Sinema açık**. |
| `cinema.everybody` | açık | **Herkes girebilir**. Kapalıyken yalnız yetkili girer. |
| `cinema.any_host` | kapalı | **Herkes her linki açabilsin**. |
| `cinema.extra_hosts` | boş | **Ek izinli siteler**, virgülle ayrılır. |
| `video.max_size` | `12` | **En büyük boyut (blok)**: 1 ile 48 arası. |
| `video.max_radius` | `32` | **Sesin en uzak mesafesi (blok)**: 4 ile 96 arası. |

Oyuncunun kendi ses ve kalite ayarları `video_client` grubundadır: [tablo](ekranda-video-4.md).

## İlk açılış

Oyuncu ilk videosunu açarken oynatıcı araçları iner. Bu sırada video ekranında ya da perdede "Video oynatıcı hazırlanıyor (yalnız bir kez)" yazısı yüzdeyle ilerler. Oyuncunun kendi ekranında açılan videoda bu yazı çıkmaz. Araçlar sonra arka planda kendiliğinden güncellenir. Sonraki videolarda bu bekleme olmaz.

## Eşzamanlılık

Aynı ekrana ya da perdeye bakanlar aynı saniyeyi izler; canlı yayında ise herkes yayının en yeni yerini görür. Saat, linki ilk açan izleyiciyle başlar. Bağlantısı yavaş olan oyuncu filme ortasından katılır; birkaç saniyelik videoyu tamamen kaçırabilir. Böyle kısa videolarda blok ayarındaki **Tekrarla** kutusunu aç.

Deneme durumu: bu sayfadaki sayılar ve adlar mod kaynağından doğrulandı. Video ekranı ve sinema için kayıtlı bir oyun içi deneme notu yok, sunucuna koymadan önce iki kişiyle dene.
