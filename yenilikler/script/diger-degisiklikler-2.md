# Diğer script API değişiklikleri (Aralık 2026)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](diger-degisiklikler.md) · [sonraki](diger-degisiklikler-3.md)

### `scheduleScript(String script, String function, int delay)` — `IScriptEvent`

- Başka bir script'in fonksiyonunu zamanlar. Dönüş: `int` (handle).
- Zamanlanmış iş, zamanlayan script'in ve oyuncunun (varsa) adına kuyruğa girer. Sınır, zamanlayan script ile oyuncu çifti başına bekleyen iş sayısıdır (oyuncu yoksa sunucu için sayılır).
- Sınır aşılırsa `IllegalStateException` fırlar: `Script "<ad>" already has N scheduled functions waiting (scripts.max_scheduled)`.

```js
function main(c) {
    var handle = c.scheduleScript("b", "main", 20);
    // handle 0 ise kuyruk doludur
    if (handle == 0) {
        c.send("Zamanlanamadi, kuyruk dolu.");
    }
}
```

### `scheduleScript(int delay, ScriptObjectMirror function)` — `IScriptEvent`

- JavaScript fonksiyonunu zamanlar. Nesne bir fonksiyon değilse hata verir (önceki davranış korunur). Dönüş: `int`.

### `scheduleScript(int delay, Consumer<IScriptEvent> consumer)` — `IScriptEvent`

- Java `Consumer` ile zamanlar. Dönüş: `int`.

### `cancelScheduled(int handle)` — `IScriptEvent` (yeni)

- Verilen handle'lı zamanlanmış işi kuyruktan siler. Dönüş: `boolean` (silindiyse `true`).
- `handle` 0 ise hiçbir şey silmez ve `false` döner.
- Yalnızca bekleyen işi iptal eder; çalışmakta olan fonksiyonu durdurmaz.

```js
function main(c) {
    var h = c.scheduleScript("other", 200);
    // ... sonra
    c.cancelScheduled(h);
}
```
