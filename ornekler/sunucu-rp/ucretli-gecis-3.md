# Örnek: Ücretli geçiş

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](ucretli-gecis-2.md)

## Nasıl çalışır

- Kaymalar bloğun kendi konumuna eklendiği için aynı script birçok gişede çalışır. Yalnız bariyerin yönü aynı olmalıdır.
- `fill` alandaki her şeyi siler ve kapanışta hepsini `BLOK` ile doldurur. Alanın içinde başka blok bırakma.
- `bitis` değeri aynı zamanda jetondur. Sunucu yavaşlayıp eski kapanış çağrısı geç gelirse, yeni ödenen geçişi kapatamaz.
- Bariyer açıkken sunucu kapanırsa ya da çevrede kimse kalmayıp alan bellekten çıkarsa bariyer açık kalır. Bir sonraki geçişte yeniden kapanır.

## Geliştirme fikirleri

- Toplanan parayı `rp_kasa` sunucu state'ine ekle.
- Ücreti taşıta göre değiştir: `p.getMount()` boş değilse iki katını al.

## İlgili sayfalar

- [Blok okuma ve koyma](../../rehberler/bloklar/blok-okuma-ve-koyma.md)
- [Jetonla iptal](../../teknikler/iptal-jetonu.md)
- [Şifreli kapı](sifreli-kapi.md)

Bu script oyunda denenmedi; yalnız Mappet API'sini taklit eden bir ortamda çalıştırıldı. Önce deneme sunucunda dene.
