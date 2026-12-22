# ZorlaBakis.js — analiz

[← ZorlaBakis.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Döngü iki oyuncunun konumundan gereken yaw ve pitch değerini hesaplar ve scriptin çalıştırıldığı oyuncunun bakışını sürekli `HEDEF` oyuncusuna çevirir.

## Giriş noktaları
- [main()](main.md): kilidi açar ya da kapatır.
- [kapat()](kapat.md): kilidi kaldırır.

## Ayarlar
- `HEDEF` (`"OyuncuAdi"`): bakisin kilitlenecegi oyuncu
- `SURE` (`0`): otomatik bitis suresi (tick). 0 = elle kapatilana kadar
- `YUMUSAK` (`1.0`): 1.0 = anlik kilit, 0.3 gibi dusuk deger = yumusak donus
- `GOZ_YUKSEKLIK` (`1.4`): OyuncuAdi'nin neresine bakilsin (1.62 = goz, 1.0 = govde)

## Dikkat
- Bakışın kilitleneceği oyuncu `HEDEF`, bakılan yükseklik `GOZ_YUKSEKLIK` ile ayarlanır.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Aç/kapa döngüsü ve jeton](../../rehberler/zamanlama/ac-kapa.md)
- [Yön hesapları: yaw, pitch ve vektörler](../../rehberler/hedefleme/yon-hesaplama.md)
- [İsim, kimlik ve seçiciyle bulma](../../rehberler/hedefleme/secici-ile-bulma.md)
- [Baktırma: bakışı çevirme ve kilitleme](../../rehberler/hareket/baktirma.md)
- [Scriptten script çağırma ve veri aktarma](../../rehberler/sohbet-ve-komut/scriptten-script-cagirma.md)
