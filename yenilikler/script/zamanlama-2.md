# Zamanlanmış script çağrıları

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](zamanlama.md) · [sonraki](zamanlama-3.md)

### `scheduleScript(String function, int delay)` — `IScriptEvent`

Aynı scriptte belirtilen fonksiyonu `delay` tick sonra çalıştırır. Varsayılan metot: `this.scheduleScript(this.getScript(), function, delay)` çağırır. Dönüş: iptal tutamacı; kuyruk doluysa `0`.

```js
function main(c) {
    c.scheduleScript("other", 20);
}

function other(c) {
    c.send("Bir saniye önce main fonksiyonu bana bunu söyledi.");
}
```

### `scheduleScript(String script, String function, int delay)` — `IScriptEvent`

Başka bir script dosyasının belirtilen fonksiyonunu `delay` tick sonra çalıştırır. Dönüş: iptal tutamacı; kuyruk doluysa `0`.

Bu scriptin bir oyuncu için zamanlayabileceği iş sayısı `scripts.max_scheduled` ile sınırlıdır (varsayılan 1024). Aşılırsa metot `IllegalStateException` fırlatır (script hatası olur). Sınır oyuncu başına ve script başınadır; oyuncu yoksa sunucu başına sayılır.

```js
// Script "a"
function main(c) {
    c.setValue("message", "Merhaba!");   // zamanlamadan ÖNCE konur
    c.scheduleScript("b", "main", 20);
}

// Script "b"
function main(c) {
    c.send("Bir saniye önce a dedi ki: " + c.getValue("message"));
}
```

### `scheduleScript(int delay, ScriptObjectMirror function)` — `IScriptEvent`

Bir JavaScript fonksiyonunu (script adı değil) `delay` tick sonra çağırır; fonksiyon tek argüman olarak bir bağlam (`IScriptEvent`) alır. `function` boş ya da fonksiyon değilse `IllegalStateException` fırlatır. Dönüş: iptal tutamacı; kuyruk doluysa `0`.

```js
function main(c) {
    c.scheduleScript(60, function (context) {
        context.send("Üç saniye sonra çağrıldı!");
    });
}
```
