# Proje P2: Yetenek seti

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](yetenek-seti-2.md)

**Düzey:** proje · **Süre:** 2 saat · **Önce oku:** [scripti eşyaya bağlama](../../rehberler/esya-tetikleyici/scripti-baglama.md), [tutma tetikleyicileri](../../rehberler/esya-tetikleyici/tutma.md) · **Önceki:** [O1](../orta/atilma.md), [O7](../orta/hasar-kalkani.md), [İ1](../ileri/enerji-sistemi.md)

## Ne yapacağız

Bir efsane setinin üç yeteneğini (atılma, şok dalgası, kalkan) tek dosyada toplayacağız. Üçü aynı enerjiyi harcar, her birinin kendi bekleme süresi vardır, ve eşya eldeyken hepsinin durumu aksiyon çubuğunda görünür.

Arşivdeki setlerde her yetenek ayrı dosyadadır ve her dosya bekleme süresini kendi başına yeniden yazar. Burada ortak işi bir kez yazıp yetenekleri birkaç satıra indireceğiz.

## Tasarım

- `enerji.js`: [İ1](../ileri/enerji-sistemi.md)'deki kütüphane, değişmeden.
- `set.js`: bu proje. Ayar dosyasında `"Libraries": ["enerji.js"]`.
- Yeteneklerin sayıları bir tabloda durur. Her yetenek fonksiyonu önce ortak kapıdan (`kullan`) geçer.
- Kalkanın hasarı emen yarısı [O7](../orta/hasar-kalkani.md)'deki `main` fonksiyonudur ve `entity_damaged` tetikleyicisinde durmaya devam eder; bu dosya yalnızca kalkanı kurar.
