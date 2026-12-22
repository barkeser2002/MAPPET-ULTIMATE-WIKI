# Zamanlanmış script çağrıları

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](zamanlama.md) · [sonraki](zamanlama-3.md)

```js
function main(c) {
    var states = c.getServer().getStates();
    var counter = states.getNumber("counter");

    if (counter < 10) {
        c.send(counter + " Mississippi...");
        states.add("counter", 1);
        c.scheduleScript(20);
    } else {
        states.reset("counter");
        c.send("Here I go!");
    }
}
```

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
