# Rehber: Oyuncunun ekranında video oynat

[← Video ve sinema](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](ekranda-video-3.md)

## Oyuncunun kendi ayarları

Her oyuncu kendi bilgisayarında McLib ayar ekranındaki Mappet bölümünden **Video izleme** (`video_client`) grubunu değiştirir.

| Ayar | Varsayılan | Anlamı |
| --- | --- | --- |
| **Videoları oynat** (`enabled`) | açık | Kapalıysa hiçbir video inmez, görünmez. |
| **Video sesi** (`volume`) | `0.8` | Oyunun ana sesi ve videonun `Volume` değeriyle çarpılır. |
| **Video kalitesi** (`quality`) | 720p | 360p, 480p, 720p ya da 1080p. |
| **Salon menüsü kendiliğinden açılsın** (`open_menu`) | açık | Yalnız [sinemada](sinema.md) kullanılır: lobide oda listesini, odada film menüsünü açar. |

Tam ekran video bu kaliteyi kullanır. Küçük çerçevedeki video en çok 480p oynar.

## Dikkat edilecekler

- Oyuncu ilk videosunu açarken oynatıcı araçları bir kez iner, bu yüzden ilk video geç başlar: [ilk açılış](video-ekrani-ve-sinema-4.md).
- Videonun saati, linki ilk açan izleyiciyle başlar. Birkaç saniyelik videoda linki geç açan oyuncu videoyu kaçırabilir.
- `Loop: true` olan video sen kapatana kadar sürer.
- Video oynarken oyunun kendi müziğinden yeni parça başlamaz.

Deneme durumu: Videolar sekmesi gerçek oyunda, tek oyunculu dünyada ve iki oyunculu yerel ağda denendi. Canlı sunucuda çok oyunculu deneme sonucu henüz yok. Bu sayfadaki aç kapa ve `@a` örnekleri oyunda ayrıca çalıştırılmadı.
