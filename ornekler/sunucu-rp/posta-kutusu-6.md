# Örnek: Posta kutusu

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](posta-kutusu-5.md)

## Nasıl çalışır (devam)

- Silme butonunun kimliğinde mektubun gönderildiği an vardır (`sil_<an>`). Buton yalnız `sil` olsaydı çift tıkın ikincisi, sıradaki mektubu okunmadan silerdi.

## Geliştirme fikirleri

- Paranın yanına eşya eki koy: [eşya kaydetme](../../rehberler/envanter/esya-kaydetme.md).
- Yetkili için bütün kayıtlı oyunculara giden `!posta herkes` komutu ekle.
- Gönderme ücreti al: tutarı `!posta yaz` için de `rp_para`dan düş.

## İlgili sayfalar

- [Cüzdan ve para gönderme](cuzdan.md)
- [Büyük veriyi saklama](../../rehberler/sistemler/buyuk-veri.md)
- [JSON kayıt](../../rehberler/veri-saklama/json-kayit.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
