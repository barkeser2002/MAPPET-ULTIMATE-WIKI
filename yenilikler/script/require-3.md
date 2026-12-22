# Script modülleri: `require()`

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](require-2.md) · [sonraki](require-4.md)

## Yükleme ve toplama

Script başlatılırken (`Script.start`, `processModules`):

1. Global kütüphaneler ve scriptin kendi kütüphaneleri birleştirilip kod başına eklenir (eski "kütüphane" özelliği, aşağıya bak).
2. `scripts.allow_require` açıksa, birleşik kodda ve modüllerde bulunan tüm `require('...')` metin sabitleri `ScriptModules.collect` ile toplanır. Toplama sırası: bulunma sırası, tekrarsız, kendi scripti hariç.
3. Her modül, kütüphane gibi `ScriptIntegrityGate.check(ad, true)` ile denetlenir (bütünlük listesi, imza taraması).
4. Her modül `__mappet_define("ad", function (module, exports, require) { ... });` biçiminde sarılıp kodun önüne eklenir.
5. Önce `PRELUDE` (`require` tanımı) çalışır, sonra scriptin kodu, en sonda `CLEANUP` ile `__mappet_define` silinir. Kayıt yalnız başlatma sırasında mümkündür.

Sınırlar:
- Script başına en çok **64 modül** (`ScriptModules.MAX_MODULES`), tüm modüllerin toplam karakteri en çok **4 MiB** (`MAX_CHARS`).
- Aşılırsa script başlamaz: `Mappet: a script can require at most 64 modules`.
- Toplama yalnız metin sabitlerini görür; `require(degisken)` ya da `obj.require(...)` (nokta ile) eşleşmez.

## Döngüsel require

- Modül önbelleğe **çalışmadan önce** girer. Bu yüzden A, B'yi, B de A'yı isterse ikinci `require` eksik kalmış bir `exports` nesnesi döner (A'nın o ana kadar doldurduğu kısım).
- Döngü hata vermez; ancak döngüdeki modül `module.exports` nesnesini yeniden atarsa, döngünün başka tarafı eski (boş) nesneyi görür.
- Çözüm: döngüye giren modüllerde fonksiyonları `module.exports` üzerine ilk satırda ata, `require`'ı fonksiyon içinde kullan.
