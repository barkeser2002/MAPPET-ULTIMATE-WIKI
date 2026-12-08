# Tetikleyici: player_command (oyuncu komut çalıştırdı)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](player-command-3.md)

## Arayüz nasıl çalışır

- Sunucu ayarları ekranı `GuiServerSettingsPanel`'dir. Global tetikleyiciler sağ yarıda bir liste kartıdır; altında seçili tetikleyicinin açıklaması ve değişkenleri gösterilir.
- Tetikleyici blok sayısı liste başlığında parantez içinde görünür (`createTooltip`).
- Forge olaylarına ait tetikleyicilerin listesi ayrı bir düzendir ve bir düzen düğmesiyle geçilir; `player_command` bu listede değildir.

## Sınırlar ve dikkat edilecekler

- Gizli listede olmayan bir giriş/parola eklentisi komutu (ör. farklı adlı bir kayıt komutu) argümanlarıyla birlikte script'e gelir. `arguments` içinde parola olabilir; bu değeri loglamayın ya da mesaj olarak göndermeyin.
- Gizli komutlar tetikleyiciye gelmez. Bu yüzden onları `cancel()` ile de engelleyemezsiniz.
- `cancel()` yalnızca komutu durdurur; oyuncuya mesaj vermez. Mesajı script'te kendiniz gönderin.
- Komut adı normalleştirilmiş gelir (`spawn`), ama `arguments` olduğu gibi (büyük/küçük harf korunmuş) gelir. Karşılaştırma yaparken argüman için `toLowerCase()` kullanın. (Nashorn ES5'te desteklenir.)
- Tetikleyici sunucu ayarlarından `playerCommand` alanı ile okunur; ayrıca `frequency` (triggerWithFrequency) ayarları blok bazında uygulanır.
