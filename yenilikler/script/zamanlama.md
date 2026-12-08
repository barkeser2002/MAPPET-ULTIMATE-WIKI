# Zamanlanmış script çağrıları

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](zamanlama-2.md)

Bir scriptin belirli sayıda tick (1 saniye = 20 tick) sonra başka bir script fonksiyonunu ya da JavaScript fonksiyonunu çalıştırmasını sağlar. Harita yapımcısı gecikmeli efektler, zamanlayıcılar ve geri sayımlar için kullanır. Sunucu sahibi ise sınırları ve oyuncu çıkışındaki davranışı ayarlar.

## Nasıl kullanılır

- Zamanlama, `c` (IScriptEvent) üzerinden yapılır: `c.scheduleScript(...)`.
- Her overload bir **tutamaç (handle)** sayısı döner. Bu sayı `c.cancelScheduled(handle)` ile iptal için kullanılır.
- Zamanlanan iş, zamanlandığı andaki bağlamın kopyasıyla çalışır: subject, object, world, server ve `setValue` ile konan değerler. Değerleri zamanlamadan **önce** `c.setValue` ile koymak gerekir; sonradan konan değerler kopyaya yansımaz.
- Tick başına bir kez işlenir. Zamanlanmış iş `0` ya da negatif gecikmeyle bir sonraki tick'te çalışır.
- Zamanlanmış iş, zamanlandığı scriptin hatalarını ve durdurma ayarını kullanır.

## Script API

### `scheduleScript(int delay)` — `IScriptEvent`

Aynı script, aynı fonksiyonla `delay` tick sonra çalışır. `delay`: kaç tick bekleneceği. Dönüş: iptal tutamacı; kuyruk doluysa `0`.
Varsayılan metot: `this.scheduleScript(this.getFunction(), delay)` çağırır.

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
