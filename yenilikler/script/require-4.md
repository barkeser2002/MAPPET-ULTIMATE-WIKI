# Script modülleri: `require()`

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](require-3.md) · [sonraki](require-5.md)

Not: Sıra yalnız açılış başlatmasını etkiler. Bir scriptin bir modülü ya da global kütüphanesi her zaman başlatma anında okunur; `require` edilen modül, sırası ne olursa olsun, o scriptin kendi motorunda hazır olur.

## Ayarlar ve komutlar

| Anahtar (McLib ayar ekranı) | Tür | Varsayılan | Aralık | Taraf | Kaynak |
|---|---|---|---|---|---|
| `scripts.allow_require` | boolean | `true` | — | sunucu (yapılandırma) | `Mappet.java:507`; metin: `en_US.lang:325`, `tr_TR.lang:325` |

- Kapalıyken (`false`) `require` toplanmaz, `PRELUDE` çalışmaz; `require` tanımsız kalır ve kullanım hatası verir. Ayarın okunduğu yer: `Script.java:152` (`requireAllowed`), her script başlatmasında.
- Açıklama metni (`tr_TR.lang:326`): modüller script başlarken okunur, kütüphaneler gibi denetlenir, değişen modüller için `/mp script reload` gerekir.

## Eski "kütüphane" özelliğinden farkı

| Konu | Kütüphane (`libraries` / `globalLibrary`) | `require()` modülü |
|---|---|---|
| Nasıl bağlanır | Kodun tamamı, başlatmada, düz metin olarak kod başına eklenir. | Yalnız `require` ile istenen modül, sarılmış fabrika olarak eklenir. |
| Kapsam | `globalLibrary` işaretli script her scriptte otomatik yüklenir (`Script.start`, `manager.globalLibraries`). `libraries` listesi yalnız o scripte eklenir (GUI: "Script kütüphaneleri"). | Yalnız isteyen script, o ad için. |
| Dışa aktarma | Yok; kütüphanedeki her üst düzey değişken scripte doğrudan girer. | `module.exports` / `exports`; değişkenler kapsamlıdır. |
| Çalışma sayısı | Her script başlatmasında bir kez, düz kod olarak. | Modül kendi içinde önbelleğe alınır, aynı script içinde bir kez çalışır. |
| Denetim | `ScriptIntegrityGate.check(ad, true)` | Aynı denetim, modül için. |
