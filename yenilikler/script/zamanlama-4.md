# Zamanlanmış script çağrıları

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](zamanlama-3.md) · [sonraki](zamanlama-5.md)

- `events.max_queued_executions`: tüm olay ve zamanlanmış iş kuyruğunun genel sınırı. Dolunca yeni iş eklenmez; `scheduleScript` bu durumda `0` döner ve sunucu günlüğüne uyarı yazılır.

Komut: bu bölümde yeni bir komut yoktur.

## Sınırlar ve dikkat edilecekler

- `scheduleScript` iki durumda hata fırlatır: script başına sınır aşılırsa (`scripts.max_scheduled`) ve geçersiz (boş) fonksiyon verilirse. Genel kuyruk dolarsa hata yerine `0` döner. Dönüş değerini kontrol etmeden `cancelScheduled` çağırmak yeterli değildir.
- `cancelScheduled` herhangi bir scriptin tutamacını iptal edebilir; tutamaç sahibi kontrolü yoktur (`removeByHandle`). Tutamaçlar sunucu genelinde tek sayaçla üretilir.
- Scriptin durdurulması (`/mp script` ile durdurulmuş script) JavaScript geri çağrısı için bekleyen işleri de durdurur (`ScriptExecutionFork.update`).
- JavaScript fonksiyonu olarak zamanlanan işte bağlamın script adı boştur: `c.getScript()` boş string döner, `c.getStorage()` hata verir.
- Oyuncu çıkınca iptal ayarı kapalıysa bekleyen iş çalışmaya devam eder; oyuncu yoksa `c.getPlayer()` `null` döner. Her zaman `null` kontrolü yapın.
- Bir iş çalışırken kendini ya da başka bir bekleyen işi iptal edebilir; iptal edilen iş bir daha çalışmaz.
- Varsayılan `scheduleScript(int delay)` yalnızca fonksiyon adı dolu olan kodda anlamlıdır; satır içi tetikleyici kodunda `scheduleScript(String, int)` ya da `scheduleScript(int, function)` kullanın.
