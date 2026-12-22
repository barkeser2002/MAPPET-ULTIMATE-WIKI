# Script modülleri: `require()`

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](require-4.md) · [sonraki](require-6.md)

## Eski "kütüphane" özelliğinden farkı

| Konu | Kütüphane (`libraries` / `globalLibrary`) | `require()` modülü |
|---|---|---|
| Nasıl bağlanır | Kodun tamamı, başlatmada, düz metin olarak kod başına eklenir. | Yalnız `require` ile istenen modül, sarılmış fabrika olarak eklenir. |
| Kapsam | `globalLibrary` işaretli script her scriptte otomatik yüklenir (`Script.start`, `manager.globalLibraries`). `libraries` listesi yalnız o scripte eklenir (GUI: "Script kütüphaneleri"). | Yalnız isteyen script, o ad için. |
| Dışa aktarma | Yok; kütüphanedeki her üst düzey değişken scripte doğrudan girer. | `module.exports` / `exports`; değişkenler kapsamlıdır. |
| Çalışma sayısı | Her script başlatmasında bir kez, düz kod olarak. | Modül kendi içinde önbelleğe alınır, aynı script içinde bir kez çalışır. |
| Denetim | `ScriptIntegrityGate.check(ad, true)` | Aynı denetim, modül için. |

| Konu | Kütüphane (`libraries` / `globalLibrary`) | `require()` modülü |
|---|---|---|
| Yenileme | Global kütüphane `/mp script reload <id>` ile yenilenince bütün scriptler yeniden başlar. Yalnız panelde kaydetmek, çalışan scriptleri yeniden başlatmaz. | Modül değişince, onu kullanan script `/mp script reload` ile yeniden başlar. |

Kısaca: büyük ortak kod ve her yerde gereken tanımlar için kütüphane; isim alanı ayrı, paylaşımlı yardımcılar için `require`.
