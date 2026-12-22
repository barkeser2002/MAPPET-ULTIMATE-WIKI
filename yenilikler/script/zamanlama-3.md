# Zamanlanmış script çağrıları

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](zamanlama-2.md) · [sonraki](zamanlama-4.md)

### `scheduleScript(int delay, ScriptObjectMirror function)` — `IScriptEvent`

Bir JavaScript fonksiyonunu (script adı değil) `delay` tick sonra çağırır; fonksiyon tek argüman olarak bir bağlam (`IScriptEvent`) alır. `function` boş ya da fonksiyon değilse `IllegalStateException` fırlatır. Dönüş: iptal tutamacı; kuyruk doluysa `0`.

```js
function main(c) {
    c.scheduleScript(60, function (context) {
        context.send("Üç saniye sonra çağrıldı!");
    });
}
```

### `scheduleScript(int delay, Consumer<IScriptEvent> consumer)` — `IScriptEvent`

Java tarafındaki `Consumer` ile aynı işi görür; `consumer` boşsa `IllegalStateException` fırlatır. Betik tarafında pratikte `scheduleScript(int, ScriptObjectMirror)` kullanılır.

### `cancelScheduled(int handle)` — `IScriptEvent`

Henüz çalışmamış bir zamanlanmış işi iptal eder. Parametre: zamanlama metodunun döndürdüğü tutamaç. Dönüş: iş hâlâ bekliyorsa ve iptal edildiyse `true`; değilse (çalışmış, zaten iptal edilmiş ya da `0`) `false`.

```js
function main(c) {
    var handle = c.scheduleScript(200, function (c) {
        c.send("Çok geç!");
    });

    // Fikir değiştirdik
    c.cancelScheduled(handle);
}
```

## Ayarlar ve komutlar

| Ayar (McLib yolu) | Etiket (tr_TR) | Tür | Varsayılan | Aralık | Taraf |
|---|---|---|---|---|---|
| `scripts.max_scheduled` | Script başına zamanlanmış fonksiyon | tam sayı | 1024 | 0 – 1000000 | sunucu |
| `scripts.cancel_scheduled_on_logout` | Çıkışta iptal et | evet/hayır | hayır (false) | — | sunucu |
| `events.max_queued_executions` | (olay kuyruğu, genel sınır) | tam sayı | 10000 | 100 – 1000000 | sunucu |
