# Script motoru: Nashorn'a giriş

[← Nashorn script motoru](index.md) · [← Master](../wiki.md)

Parça 5/5 · [önceki](motor-4.md)

## Hata olunca ne olur

1. Script hatası `ScriptException` olarak yakalanır. Satır numarası, kütüphane ve script adına göre yeniden eşlenir (`Script.processScriptException`). Mesaj `... (in ana)` biçiminde görünür.
2. Hata sunucu konsoluna ve Mappet günlüğüne yazılır. Aynı script çok hata verirse, 10 saniyede bir özet satırı yazılır.
3. Ops (operatör) yetkisi olan oyunculara sohbet bildirimi gider. Aynı script için bildirim en fazla 5 dakikada bir gelir (`ERROR_NOTIFY_INTERVAL_MS`).
4. `scripts.disable_after_errors` eşiğine 60 saniye içinde ulaşılırsa script durdurulur. Bu durumda ops'a ayrı bir bildirim gider. Durdurulan script çalışmaz, çağrıları da hata verir.
5. Durdurma bellekte tutulur: sunucu yeniden başlarsa tüm scriptler yeniden çalışır. `/mp script disable <id>` ve `/mp script enable <id>` ile elle yönetilir.
6. `/mp script exec` ve `/mp script eval` komutunu çalıştıran oyuncuya hata satır ve sütun numarasıyla gösterilir.
7. Satır içi tetikleyici hataları `(inline-trigger)` adıyla kaydedilir. Zamanlanmış fonksiyon hataları, onu zamanlayan scriptin adıyla kaydedilir.

## Sınırlar ve dikkat edilecekler

- Satır içi kod her tetiklemede temiz bir ortamda çalışır; değişken tutmaz. Kalıcı veri için adlı bir script kullanın.
- `c.getStorage()` yalnız kayıtlı (adlı) scriptlerde çalışır. Satır içi kodda ve REPL'de `IllegalStateException` fırlatır.
- İzin listesi Mappet'in kodundadır (`MappetClassFilter`); onu değiştiren bir ayar ya da komut yoktur. Listede olmayan bir sınıf için yeni bir Mappet derlemesi gerekir, bu yüzden önce aynı işi yapan bir Mappet API yöntemi ara.
