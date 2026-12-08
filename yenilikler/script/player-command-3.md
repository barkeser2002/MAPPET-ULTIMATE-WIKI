# Tetikleyici: player_command (oyuncu komut çalıştırdı)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](player-command-2.md) · [sonraki](player-command-4.md)

- Ad, `CommandTriggerFilter.name(...)` ile normalize edilir: boşluklar kırpılır, küçük harfe çevrilir, `:` öncesi kısım atılır. Yani `AuthMe:LOGIN` de gizlenir.
- Gizleme yalnızca komut **adına** bakar. Gizli olmayan bir komutun argümanları (`arguments`) olduğu gibi gelir.
- Hiçbir ayar anahtarı ile liste değiştirilemez; liste kodda sabittir.

## Kendi kendini tetikleme koruması

- `CommandTriggerFilter` içinde tek bir `running` bayrağı tutulur. `enter()` zaten çalışıyorsa `false` döner ve tetikleyici tekrar çalışmaz.
- Çalıştırma `try/finally` içinde `exit()` ile bitirilir, yani bayrak her durumda temizlenir.
- Bu, tetikleyicinin içinden çalıştırılan komutun döngü yapmasını engeller.

## Ayarlar ve komutlar

Bu tetikleyicinin ayrı bir ayar anahtarı veya komutu yoktur. Yönetim, sunucu ayarları ekranındaki tetikleyici listesi üzerinden yapılır.

| Konum | Anahtar / metin | Açıklama |
|---|---|---|
| Sunucu ayarları sekmesi | `mappet.gui.panels.settings` = "Server settings" | Yetki: `SETTINGS` |
| Global tetikleyici listesi | `mappet.gui.settings.triggers.player_command` = "Oyuncu: komut çalıştırdı" | Kayıt anahtarı `player_command` |
| Açıklama | `mappet.gui.settings.triggers.descriptions.player_command` | Iptal edilebilirlik, gizli komutlar |
| Değişkenler | `mappet.gui.settings.triggers.variables.player_command` | `command`, `arguments` |

Kayıt, `ServerSettings` içinde `register("player_command", new Trigger())` ile yapılır. Alias yoktur.
