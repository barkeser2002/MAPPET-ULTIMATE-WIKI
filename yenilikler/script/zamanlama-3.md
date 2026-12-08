# Zamanlanmış script çağrıları

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](zamanlama-2.md) · [sonraki](zamanlama-4.md)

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

- `scripts.max_scheduled`: 0 sınırsızdır. Bir script aynı oyuncu için bu sayıdan fazla bekleyen iş zamanlarsa hata alır. Ayar, `scripts` kategorisinde `max_scheduled` anahtarıdır (`Mappet.java`, `scriptsMaxScheduled`).
- `scripts.cancel_scheduled_on_logout`: açıksa oyuncu çıkınca, o oyuncu için çalışacak bekleyen işler silinir. Oyuncusuz (sunucu) işler silinmez. (`Mappet.java`, `scriptsCancelScheduledOnLogout`; uygulama `EventHandler.java`, çıkış olayında `removeByOwner`.)
