# Oyuncu boyut değiştirdi tetikleyicisi (`player_dimension_change`)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](player-dimension-change-2.md)

Dil dosyası metinleri (`tr_TR.lang`, satır 1035–1037):
- Başlık: "Oyuncu: boyut değiştirdi"
- Açıklama: "Bu tetikleyici bir oyuncu başka bir boyuta geçtikten sonra tetiklenir."
- Değişkenler: `from` (ayrıldığı boyutun kimliği), `to` (şimdi bulunduğu boyutun kimliği).

## Aralık 2026'da eklenen diğer sunucu tetikleyicileri

Sunucu ayarlarına Aralık'ta iki tetikleyici eklendi:

| Anahtar | Açıklama |
|---|---|
| `player_command` | Oyuncu bir komut çalıştırınca tetiklenir. İptal edilebilir. Bağlam: `command` (komut adı, küçük harf, eklenti öneksiz), `arguments` (geri kalan metin). Giriş/parola komutları bu tetikleyiciyi çalıştırmaz. |
| `player_dimension_change` | Bu sayfanın konusu. |

`player_command` ayrıntısı: [Tetikleyici: player_command](player-command.md).

## Arayüz nasıl çalışır

Tetikleyici blokları Mappet paneli > **Sunucu ayarları** bölümündeki tetikleyici listesinden düzenlenir.

## Sınırlar ve dikkat edilecekler

- Tetikleyici yalnızca boyut değişikliği olduğunda çalışır. Oyuncu aynı boyutta ışınlanırsa çalışmaz (olay, boyut değişmediği sürece gönderilmez).
- Kara liste ya da `DimensionRegistry.teleportBack` ile geri ışınlanma, yeni bir boyut değişikliğidir: tetikleyici ikinci kez, bu kez dönüş yönüyle çalışır. Tetikleyici kara liste denetiminden önce çalıştığı için oyuncunun alınmadığı boyut da `to` olarak gelir.
- Tetikleyici, oyuncu sunucuda değilse (istemci) çalışmaz.
- Ağır bir script çalıştırılırsa her boyut değişiminde gecikme olur; oyuncu geçişleri sık ise hafif tutun.
