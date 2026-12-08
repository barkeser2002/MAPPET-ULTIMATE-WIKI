# Diğer script API değişiklikleri (Aralık 2026)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](diger-degisiklikler-2.md)

Bu bölüm, ses/doku/http/storage/schedule/fill konularında anlatılmayan script API değişikliklerini toplar. Script yazarı (harita yapımcısı) ve sunucu sahibi için. Ses, doku, http, storage, schedule ve fill ayrıntıları ilgili bölümlerde.

## Nasıl kullanılır

Bu değişikliklerin çoğu otomatiktir; script yazarının bir şey açması gerekmez. Dikkat edilmesi gerekenler:

- Zamanlanmış fonksiyonların sayısı `scripts.max_scheduled` ile sınırlıdır.
- Zamanlanmış bir işi iptal etmek için `scheduleScript` çağrısının döndürdüğü sayı kullanılır.
- Bir script'in saklı değerlerine (`getStorage`) yalnızca kayıtlı bir script'ten erişilebilir. Satır içi trigger kodunda ve REPL'de hata verir.
- Hata sayımı ve loglama artık merkezi `ScriptManager.reportError` üzerinden yapılır. Hatalar `printStackTrace` ile konsola basılmaz.

## Script API

### `scheduleScript(int delay)` — `IScriptEvent` (`ScriptEvent`)

- Aynı script'in aynı fonksiyonunu `delay` tick sonra çalıştırır.
- **Değişti:** dönüş tipi `void` idi, artık `int`. Dönen sayı `cancelScheduled` için handle'dır. `0` dönerse kuyruk doludur ve iş zamanlanmamıştır.
- Aşağıdaki üç `scheduleScript` overload'u da aynı şekilde `int` döndürür.

### `scheduleScript(String function, int delay)` — `IScriptEvent`

- Aynı script içinde verilen fonksiyonu `delay` tick sonra çalıştırır. Dönüş: `int` (handle, 0 = kuyruk dolu).
