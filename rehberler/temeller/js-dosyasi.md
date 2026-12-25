# Rehber: Scripti .js dosyasından yükle, dosyaya kaydet

[← Temeller](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](js-dosyasi-2.md)

Kodu bilgisayarındaki bir editörde yazıyorsan kopyalayıp yapıştırman gerekmez. **Scriptler** panelindeki iki simge dosyayı doğrudan açar ve kaydeder. Sunucu klasörüne erişimin olması da gerekmez.

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

## Dosyadan yükle

1. Panelde scripti aç ya da yeni bir script oluştur.
2. **Dosyadan yükle...** simgesine bas ve bilgisayarındaki dosyayı seç.
3. Editördeki kodun yerine dosyadaki kod gelir. "editöre yüklendi" yazısı satır sayısını söyler.
4. Kodu kontrol et, sonra `Ctrl + S` ile kaydet.

Yükleme editördeki kodun tamamını değiştirir, sonuna eklemez. Yanlış dosyayı seçtiysen `Ctrl + Z` eski kodu geri getirir. Kaydettiysen [sürüm geçmişinden](surum-gecmisi.md) dönersin.

Kod sunucuya kaydettiğinde gider. Panelden çıkmak ya da başka bir scripte geçmek de kaydeder.

## Dosyaya kaydet

**Dosyaya kaydet...** editörde o anda ne varsa onu yazar; henüz kaydetmediğin değişiklikler de dosyaya girer. Dosya senin bilgisayarında durur, sunucudaki script değişmez.

Yalnız kod kaydedilir. Benzersiz kutusu ve kütüphaneler gibi [script ayarları](ayar-dosyasi.md) dosyada olmaz, başka bir sunucuya taşırken bunları panelden yeniden ayarla.

## Sınırlar

| Konu | Kural |
| --- | --- |
| Dosya türü | Yalnız metin dosyası, en çok 4 MB. |
| Pencere | Scriptin uzantısındaki dosyaları gösterir. Aynı anda tek dosya penceresi açılır. |
| Türkçe harf | UTF-8 ve Windows'un Türkçe kodlamasıyla (windows-1254) kaydedilmiş dosyalar doğru okunur. Kaydedilen dosya UTF-8 olur. |
| Yetki | Scripti düzenleme izni gerekir. |
