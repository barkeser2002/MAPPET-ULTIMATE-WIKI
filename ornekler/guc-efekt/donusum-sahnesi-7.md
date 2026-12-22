# Örnek: Dönüşüm sahnesi

[← Güç ve efekt örnekleri](index.md) · [← Master](../../wiki.md)

Parça 7/7 · [önceki](donusum-sahnesi-6.md)

## Genişletme fikirleri

- Birden çok basamak yap: `BASAMAKLAR` tablosunda renk, süre ve güçleri tut, biçimdeyken yeniden kullanınca bir üst basamağa geç.
- Üst biçime özel yetenek aç: `patla` içinde oyuncunun state'ine `donusum_acik` yaz, `geriDon` içinde sil; başka scriptler bu değere baksın.
- Can azalınca kendiliğinden tetikle: `entity_damaged` içinde canın dörtte birinin altına inince `main` çağır.

## İlgili sayfalar

- [Zaman çizelgesi](../../teknikler/zaman-cizelgesi.md)
- [Morph'u yedekleme](../../teknikler/morph-yedekle.md)
- [Morph oluşturma ve uygulama](../../rehberler/morph/morph-olusturma.md)
- [Gece dönüşümü](gece-donusumu.md)
