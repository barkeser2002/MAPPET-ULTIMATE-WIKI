# SuperDuyma.js — analiz

[← SuperDuyma.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Güç açıkken sohbet tetikleyicisine gelen mesajlar, gönderenin uzaklığı ve yönüyle birlikte güç sahibine iletilir. 30 blok ve daha yakındakiler zaten duyulduğu için iletilmez; `NORMAL_SOHBET_MESAFESI` 0 yapılırsa onlar da iletilir. Sohbete "duyma" yazmak da gücü açıp kapatır.

## Giriş noktaları
- [main()](main.md): sohbetten çağrıldıysa mesajı iletir, elle çağrıldıysa gücü açar ya da kapatır.

## Dikkat
- Mesajları görebilmesi için aynı script sohbet tetikleyicisine de bağlanmalıdır.
- `SAHIPLER` boş bırakılırsa herkes açabilir ve başkalarının konuşmalarını duyabilir.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Tetikleyiciler ve gönderdikleri değerler](../../rehberler/temeller/tetikleyiciler.md)
- [Yetki kontrolü: scripti kim kullanabilir](../../rehberler/temeller/yetki-kontrolu.md)
- [Nashorn (ES5) kuralları](../../rehberler/temeller/nashorn-kurallari.md)
- [Oyuncuya mesaj gönderme](../../rehberler/temeller/mesaj-gonderme.md)
- [Geçici bellek: mappet.set ve mappet.get](../../rehberler/veri-saklama/gecici-bellek.md)
- [Yarıçap taraması: çevredeki varlıklar](../../rehberler/hedefleme/yaricap-taramasi.md)
- [Yön hesapları: yaw, pitch ve vektörler](../../rehberler/hedefleme/yon-hesaplama.md)
- [Sohbet komutu yazma](../../rehberler/sohbet-ve-komut/sohbet-komutu.md)
