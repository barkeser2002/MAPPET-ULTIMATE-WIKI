# Script sandbox (hangi sınıflara erişilir, dosya hapishanesi, komut koruması)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/10 · [sonraki](sandbox-2.md)

Sunucunun scriptlerini sınırlayan katmanlar: hangi Java sınıfına erişilebileceği, kodda hangi ifadelerin geçemeyeceği, hangi dosyaya yazılabileceği, hangi komutların çalışabileceği ve hangi ham Minecraft nesnelerinin kullanıldığının ölçümü. Harita yapımcısı için asıl soru: "script neden hata veriyor ya da bir şey yapmıyor?" Bu bölüm o soruya cevap verir. Sunucu sahibi ayarları `/mp security` komutuyla değiştirir.

## Katmanlar (hangisi neyi engeller)

| Katman | Sınıf | Ne engeller | Varsayılan kip |
|---|---|---|---|
| Sınıf filtresi | `MappetClassFilter` | `Java.type(...)` ve `Packages` ile yalnızca izinli Java sınıfları açılır | (kip yok, her zaman açık) |
| Kod taraması | `MappetScriptGuard` | Metninde yasak bir ifade geçen script (`java.io.FileOutputStream`, `java.net.URL`, süreç başlatma) ne kaydedilir ne çalışır | (kip yok, her zaman açık) |
| Dosya/süreç hapishanesi | `MappetSecurityJail` + `JailPaths` + `JailPolicy` | Script thread'inde dosya yazma/okuma, süreç başlatma, JVM kapatma, native kütüphane, soket dinleme | `ScriptSandbox`: enforce |
| Komut koruması | `MappetCommandGuard` | Script'in çalıştırdığı tehlikeli komutlar (`op`, `ban`, `stop`...) | `CommandGuard`: enforce |
| Ölçüm | `ScriptRawAccess` | Hiçbir şey engellemez; ham Minecraft nesnesi kullanımını sayar | (her zaman, hapis açıkken) |
| Metin temizliği | `ScriptSanitizer` | Motordan `load`, `exit`, `$EXEC`, `readLine`, `engine`, `context` gibi globalleri kaldırır | (her zaman) |
