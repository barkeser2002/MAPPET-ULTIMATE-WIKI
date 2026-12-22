# Örnek: Dönüşüm sahnesi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 7/7 · [önceki](donusum-sahnesi-6.md)

## Nasıl çalışıyor

- Dönüşüm dört aşamalıdır ve her aşamanın kendi işlevi vardır. `FORM[ad]` kaydı hangi aşamada olduğunu söyler; hem çift başlatmayı önler hem de erken bitirme isteğini taşır.
- Erken bitirme isteği işi hemen yapmaz, yalnızca `bitir` bayrağını yazar. Geri dönüş tek yerden, döngüden çalışır; böylece iki kez geri dönülmez.
- Eski morph state'te durur. Sunucu üst biçimdeyken kapansa bile kayıt silinmez ve `giris` onu geri verir.
- Döngüde `scheduleScript` süresi bir eksik yazılır; 0 bir sonraki tick demektir. Nedeni: [döngü süresi](dongu-suresi.md).

## Genişletme fikirleri

- Birden çok basamak yap: `BASAMAKLAR` tablosunda renk, süre ve güçleri tut, biçimdeyken yeniden kullanınca bir üst basamağa geç.
- Üst biçime özel yetenek aç: `patla` içinde oyuncunun state'ine `donusum_acik` yaz, `geriDon` içinde sil; başka scriptler bu değere baksın.
- Can azalınca kendiliğinden tetikle: `entity_damaged` içinde canın dörtte birinin altına inince `main` çağır.

## İlgili sayfalar

- [Zaman çizelgesi](../../teknikler/zaman-cizelgesi.md)
- [Morph'u yedekleme](../../teknikler/morph-yedekle.md)
- [Morph oluşturma ve uygulama](../../rehberler/morph/morph-olusturma.md)
- [Gece dönüşümü](gece-donusumu.md)
