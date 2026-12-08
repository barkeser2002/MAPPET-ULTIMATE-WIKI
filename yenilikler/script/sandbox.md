# Script sandbox (hangi sınıflara erişilir, dosya hapishanesi, komut koruması)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/9 · [sonraki](sandbox-2.md)

Sunucunun scriptlerini sınırlayan dört katman: hangi Java sınıfına erişilebileceği, hangi dosyaya yazılabileceği, hangi komutların çalışabileceği ve hangi ham Minecraft nesnelerinin kullanıldığının ölçümü. Harita yapımcısı için asıl soru: "script neden hata veriyor ya da bir şey yapmıyor?" Bu bölüm o soruya cevap verir. Sunucu sahibi ayarları `/mp security` komutuyla değiştirir.

## Katmanlar (hangisi neyi engeller)

| Katman | Sınıf | Ne engeller | Varsayılan kip |
|---|---|---|---|
| Sınıf filtresi | `MappetClassFilter` | `Java.type(...)` ve `Packages` ile yalnızca izinli Java sınıfları açılır | (kip yok, her zaman açık) |
| Dosya/süreç hapishanesi | `MappetSecurityJail` + `JailPaths` + `JailPolicy` | Script thread'inde dosya yazma/okuma, süreç başlatma, JVM kapatma, native kütüphane, soket dinleme | `ScriptSandbox`: enforce |
| Komut koruması | `MappetCommandGuard` | Script'in çalıştırdığı tehlikeli komutlar (`op`, `ban`, `stop`...) | `CommandGuard`: enforce |
| Ölçüm | `ScriptRawAccess` | Hiçbir şey engellemez; ham Minecraft nesnesi kullanımını sayar | (her zaman, hapis açıkken) |
| Metin temizliği | `ScriptSanitizer` | Motordan `load`, `exit`, `$EXEC`, `readLine`, `engine`, `context` gibi globalleri kaldırır | (her zaman) |
