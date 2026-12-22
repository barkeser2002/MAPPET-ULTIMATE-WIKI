# Zamanlanmış script çağrıları

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](zamanlama-4.md) · [sonraki](zamanlama-6.md)

## Sınırlar ve dikkat edilecekler

- `scheduleScript` iki durumda hata fırlatır: script başına sınır aşılırsa (`scripts.max_scheduled`) ve geçersiz (boş) fonksiyon verilirse. Genel kuyruk dolarsa hata yerine `0` döner. Dönen `0` bir tutamaç değildir: `cancelScheduled(0)` hiçbir şeyi iptal etmez ve `false` döner.
- `cancelScheduled` herhangi bir scriptin tutamacını iptal edebilir; tutamaç sahibi kontrolü yoktur (`removeByHandle`). Tutamaçlar sunucu genelinde tek sayaçla üretilir.
- Scriptin durdurulması (`/mp script` ile durdurulmuş script) JavaScript geri çağrısı için bekleyen işleri de durdurur (`ScriptExecutionFork.update`).
- JavaScript fonksiyonu olarak zamanlanan işte bağlamın script adı boştur: `c.getScript()` boş string döner, `c.getStorage()` hata verir.
- Oyuncu çıkınca iptal ayarı kapalıysa bekleyen iş çalışmaya devam eder. `c.getPlayer()` o zaman `null` dönmez, çıkmış oyuncunun eski nesnesini verir; ona yapılan değişiklik oyuncunun yeni girişine yansımaz. Oyuncunun hâlâ içeride olduğunu `c.getServer().isOnline(ad)` ile denetleyin. `null` yalnız iş oyuncusuz zamanlandıysa döner.
- Bir iş çalışırken kendini ya da başka bir bekleyen işi iptal edebilir; iptal edilen iş bir daha çalışmaz.
- `scheduleScript(int delay)` ve `scheduleScript(String function, int delay)` bulunduğu scripti adıyla yeniden çağırır. Satır içi tetikleyici kodunun script adı olmadığı için ikisi de orada hiçbir şey çalıştırmaz ve hata da vermez. Satır içi kodda `scheduleScript(String script, String function, int delay)` ya da `scheduleScript(int, function)` kullanın.
