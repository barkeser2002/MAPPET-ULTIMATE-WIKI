# Oyuncu boyut değiştirdi tetikleyicisi (`player_dimension_change`)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](player-dimension-change-2.md)

## Aralık 2026'da eklenen diğer sunucu tetikleyicileri

`git diff a51d2bb HEAD -- src/main/java/mchorse/mappet/api/misc/ServerSettings.java` sonucuna göre bu dosyaya Aralık'ta iki tetikleyici eklenmiştir:

| Anahtar | Alan | Kayıt satırı | Açıklama |
|---|---|---|---|
| `player_command` | `playerCommand` | `ServerSettings.java:151` | Oyuncu bir komut çalıştırınca tetiklenir. İptal edilebilir. Bağlam: `command` (komut adı, küçük harf, eklenti öneksiz), `arguments` (geri kalan metin). Giriş/parola komutları bu tetikleyiciyi çalıştırmaz. |
| `player_dimension_change` | `playerDimensionChange` | `ServerSettings.java:152` | Bu bölümün konusu. |

Aynı diff'te ek olarak: `trigger.profileId = key;` (kayıt sırasında), `profileId = "forge:" + key` (Forge tetikleyicileri için) ve dosya okuma/yazma değişiklikleri (`unreadable` bayrağı, `readRecovering`, `writeKeepingBackup`) yer alır. Bunlar yeni tetikleyici değildir.

## Arayüz nasıl çalışır

Bu konu bir arayüz konusu değildir. Tetikleyici blokları, ayar ekranındaki tetikleyici listesinden (`mappet.gui.settings.triggers.*`) düzenlenir. Ekranın tam yolu doğrulanmadı.

## Sınırlar ve dikkat edilecekler

- Tetikleyici yalnızca boyut değişikliği olduğunda çalışır. Oyuncu aynı boyutta ışınlanırsa çalışmaz (olay, boyut değişmediği sürece gönderilmez).
- Kara liste ya da `DimensionRegistry.teleportBack` ile geri ışınlanma, yeni bir boyut değişikliği olayı üretir; bu durumda tetikleyici ikinci kez çalışabilir (doğrulanmadı).
- Tetikleyici, oyuncu sunucuda değilse (istemci) çalışmaz.
- Ağır bir script çalıştırılırsa her boyut değişiminde gecikme olur; oyuncu geçişleri sık ise hafif tutun.
