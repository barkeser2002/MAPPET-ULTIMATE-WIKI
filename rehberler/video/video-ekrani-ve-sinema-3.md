# Rehber: Video ekranı ve sinema

[← Video ve sinema](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](video-ekrani-ve-sinema-2.md) · [sonraki](video-ekrani-ve-sinema-4.md)

Koordinat bloğun yeridir, `~` kullanılabilir. Komut, yazanın bulunduğu boyutta çalışır ve bloğun çevresi yüklü olmalıdır. O yerde ekran yoksa ya da link açılamaz türdense hata yazar. Komut başarılı olunca mesaj yazmaz. Oynayan film yokken `pause`, `resume` ve `seek` de sessizce hiçbir şey yapmaz.

Aynı satırı scriptten `c.executeCommand("/mp video 100 65 -20 play tanitim")` diye çalıştırabilirsin. Script olayı hangi boyuttaysa ekran da orada aranır.

## Sinema

Sinemanın kendi sayfaları var:

- [Sinema odası aç](sinema.md): giriş ve çıkış, oda listesi, davetli oda, sıra ve oy, mesajlar
- [Aile koruması](aile-korumasi.md): hangi siteler açılır, site ekleme, kapatma

## Ayarlar

Sunucu ayarları McLib ayar ekranında Mappet'in altındadır.

| Ayar | Varsayılan | Anlamı |
| --- | --- | --- |
| `cinema.enabled` | açık | **Sinema açık**. |
| `cinema.everybody` | açık | **Herkes girebilir**. Kapalıyken yalnız **Tetikleyici ve blok düzenleyicileri** izni olan girer. |
| `cinema.any_host` | kapalı | **Herkes her linki açabilsin**. Yalnız aile koruması kapalı odalarda geçerlidir. |
| `cinema.extra_hosts` | boş | **Ek izinli siteler**, virgülle ayrılır. Yalnız aile koruması kapalı odalarda geçerlidir. |
| `video.max_size` | `12` | **En büyük boyut (blok)**: 1 ile 48 arası. |
| `video.max_radius` | `32` | **Sesin en uzak mesafesi (blok)**: 4 ile 96 arası. |

Aile koruması bu ekranda değil, sinemadaki oda listesindedir: [aile koruması](aile-korumasi.md).

Bir siteye ya da her linke izin verirken şunu düşün: dosyayı barındıran kişi, izleyen herkesin IP adresini görebilir.
