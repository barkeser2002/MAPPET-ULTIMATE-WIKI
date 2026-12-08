# Tetikleyici: player_command (oyuncu komut çalıştırdı)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](player-command-2.md)

Global (sunucu geneli) bir tetikleyicidir. Bir oyuncu komut çalıştırdığında devreye girer ve komutu iptal edebilir. Harita yapımcısı ve sunucu sahibi için: komutları kendi script'lerinle karşılamak, yetkisiz komutları engellemek ya da komut argümanlarını okumak için kullanılır.

## Ne zaman tetiklenir

- Forge `CommandEvent` olayına bağlıdır (`EventHandler.onPlayerCommand`). Olay, komut çalıştırılmadan önce gelir.
- Yalnızca komutu oyuncu çalıştırdığında tetiklenir: gönderen `EntityPlayerMP` olmalıdır. Konsol ve komut bloğu gönderenleri tetiklemez.
- Tetikleyicinin hiç script/bloğu yoksa olay erken döner, hiçbir şey yapılmaz.
- Komut adı gizli listedeyse (aşağıdaki tablo) tetikleyici hiç çalışmaz.
- Komut, bu tetikleyicinin çalıştırdığı bir komutsa (tetikleyici içinden oyuncu adına komut) tekrar tetiklenmez.

## Nasıl kullanılır

1. Sunucu ayarlarını aç: dashboard'da **Server settings** (`mappet.gui.panels.settings`) sekmesi. Bu sekme yalnızca `SETTINGS` yetkisi olan kullanıcıya görünür.
2. **Global triggers** (`mappet.gui.settings.title`) bölümünde listeden **Oyuncu: komut çalıştırdı** (`player_command`) kaydını seç.
3. Sağdaki düzenleyicide bu tetikleyiciye bir script veya blok ekle.
4. Script içinde `c.getValue("command")` ve `c.getValue("arguments")` ile komutu oku; gerekirse `c.cancel()` ile komutu durdur.

## Script API

Olay değerleri `c.getValue(anahtar)` ile okunur. Tetikleyici şu anahtarları yazar:
