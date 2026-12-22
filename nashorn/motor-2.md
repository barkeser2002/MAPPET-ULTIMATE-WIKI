# Script motoru: Nashorn'a giriş

[← Nashorn script motoru](index.md) · [← Master](../wiki.md)

Parça 2/5 · [önceki](motor.md) · [sonraki](motor-3.md)

## Çalıştırma yolları

| Yol | Nasıl | Ne çalışır | Kaynak |
|---|---|---|---|
| Tetikleyici script bloğu (adlı) | Tetikleyicide script id ve fonksiyon adı (boşsa `main`) | `Mappet.scripts.execute(id, fonksiyon, veri)` | `ScriptTriggerBlock.java:82` |
| Satır içi (inline) script | Tetikleyici bloğunda `inline` açık; kod bloğun içinde | Kod bir kez `eval` edilir; fonksiyon çağrılmaz | `ScriptTriggerBlock.java:53-72` |
| `/mp script exec` | `/mp script exec <hedef> <id> [fonksiyon] [veri]` | Adlı script, verilen fonksiyon | `CommandScriptExec.java:43-60` |
| `/mp script eval` (REPL) | Oyuncu komut satırından kod yazar | Oyuncuya özel kalıcı motor | `ScriptManager.executeRepl` |
| Zamanlanmış çağrı | Script `c.scheduleScript(gecikme)`, `c.scheduleScript("fonksiyonAdi", gecikme)` ya da `c.scheduleScript(gecikme, function (c) { ... })` ile iş ekler | `ScriptExecutionFork`: adlı script ya da JS fonksiyonu, gecikme tick olarak | `IScriptEvent.java:142`, `ScriptExecutionFork.java:101` |

Inline script ile adlı script arasındaki fark: inline kodda fonksiyon yoktur, bloğun içindeki kod doğrudan çalışır. Adlı scriptin fonksiyonları ise dosyadan okunur ve ismiyle çağrılır.

## Global değişkenler

Motor her çalıştırmada bazı globaller koyar:

| Ad | Ne | Nerede |
|---|---|---|
| `mappet` | Mappet API fabrikası (`ScriptFactory`) | Her script başlatılırken (`Script.start`), REPL ve inline eval'de |
| `context`, `engine` | Script için kapalıdır, ikisi de `undefined` görünür. Veriye `c` ile ulaşılır | Her yerde |
| `c` | Olay nesnesi (`ScriptEvent`) | Fonksiyon parametresi olarak; inline ve REPL'de de global |
| `s` | `c.getSubject()` kısayolu | Yalnız REPL'de |
| `__repl__` | REPL çıktı nesnesi (`print` buraya yönlenir) | Yalnız REPL'de |
