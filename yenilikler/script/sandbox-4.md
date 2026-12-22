# Script sandbox (hangi sınıflara erişilir, dosya hapishanesi, komut koruması)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/10 · [önceki](sandbox-3.md) · [sonraki](sandbox-5.md)

| Belirti / log satırı | Neden | Ne yapmalı |
|---|---|---|
| `[Mappet-Jail] SCRIPT KLASORU YAZMA ...` (`JailPermissions`) | `<dünya>/scripts` klasörüne yazma. Varsayılan kip `log`: yazılır ama loglanır. `enforce` iken engellenir | Script'in başka script dosyası yazmasına gerek yoksa bu işlemi kaldırın |
| `[Mappet-Jail] GECICI KLASOR YAZMA ...` (`ScriptTemp`) | Sistem geçici klasörüne yazma. Varsayılan `log` | Geçici dosya yerine değişkende ya da depoda tutun |
| `[Mappet-Jail] AG reddedildi` / `DISA CIKIS reddedildi` | Ağ isteği. `ScriptNetwork` varsayılanı `log`. Dış çıkış bekçisi ise özel ağ, loopback ve link-local adreslere izin vermez | HTTP isteğini genel bir adrese yapın |
| `[Mappet-Jail] SUREC/TERMINAL reddedildi`, `JVM KAPATMA`, `NATIVE KUTUPHANE` | Her zaman engellenir (`enforce` ya da `log`'dan bağımsız olarak sandbox açıksa) | Bu işlemler script için yasaktır |
| `[Mappet-CommandGuard] ENGELLENDI: '<kök>' komutu ...` | Komutun kök adı yasaklı (aşağıdaki liste) | `op`, `ban`, `stop` gibi komutları script'ten kaldırın |
| `[Mappet-CommandGuard] (LOG-ONLY) ...` | `CommandGuard` kipi `log`; komut çalışır | Yalnızca bilgi |
| `ReferenceError` (ör. `load` tanımsız) | `ScriptSanitizer` bu globali motordan kaldırdı | `load`, `loadWithNewGlobal`, `exit`, `quit`, `readLine`, `readFully`, `$EXEC`, `$ENV`, `$ARG`, `$OUT`, `$ERR`, `engine`, `context` kullanmayın |
| Ham nesne script'i çalışıyor ama `/mp security rawusage` boş | Hapis kapalı (`ScriptSandbox: off`) ya da sayım yalnızca hapis açıkken yapılır | Kipi kontrol edin; ya da `rawusage reset` sonrası tekrar deneyin |
