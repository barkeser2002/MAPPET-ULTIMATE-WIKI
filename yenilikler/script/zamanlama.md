# Zamanlanmış script çağrıları

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](zamanlama-2.md)

Bir scriptin belirli sayıda tick (1 saniye = 20 tick) sonra başka bir script fonksiyonunu ya da JavaScript fonksiyonunu çalıştırmasını sağlar. Harita yapımcısı gecikmeli efektler, zamanlayıcılar ve geri sayımlar için kullanır. Sunucu sahibi ise sınırları ve oyuncu çıkışındaki davranışı ayarlar.

## Nasıl kullanılır

- Zamanlama, `c` (IScriptEvent) üzerinden yapılır: `c.scheduleScript(...)`.
- Her overload bir **tutamaç (handle)** sayısı döner. Bu sayı `c.cancelScheduled(handle)` ile iptal için kullanılır.
- Zamanlanan iş, zamanlandığı andaki bağlamın kopyasıyla çalışır: subject, object, world, server ve `setValue` ile konan değerler. Değerleri zamanlamadan **önce** `c.setValue` ile koymak gerekir; sonradan konan değerler kopyaya yansımaz.
- Kuyruk her tick'in sonunda bir kez işlenir. Tetikleyiciden `0` yazılan iş aynı tick'in sonunda çalışır. Zamanlanmış bir işin içinden yazılan gecikme bir tick uzar: `0` sonraki tick, `19` ise 20 tick sonra demektir ([ayrıntı](../../ornekler/guc-efekt/dongu-suresi.md)).
- Zamanlanan JavaScript fonksiyonunun hatası onu zamanlayan scripte yazılır; o script durdurulmuşsa fonksiyon çalışmaz. Adıyla zamanlanan scriptin hatası ise kendi adına yazılır.

## Script API

### `scheduleScript(int delay)` — `IScriptEvent`

Aynı script, aynı fonksiyonla `delay` tick sonra çalışır. `delay`: kaç tick bekleneceği. Dönüş: iptal tutamacı; kuyruk doluysa `0`.
Varsayılan metot: `this.scheduleScript(this.getFunction(), delay)` çağırır.
