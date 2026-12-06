# Çalışma İ1: Enerji sistemi ve kütüphane scripti

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](enerji-sistemi-2.md)

## Neden böyle

- Dolum bir hesap, bir süreç değil. Oyuncu bir saat hiçbir şey yapmasa da tek satır çalışmaz; baktığı an `değer + geçen saniye × 5` hesaplanır ve 100'de kesilir. Çevrimdışıyken de "dolmuş" olur.
- Yazma her zaman iki anahtarı birlikte günceller. Değeri yazıp anı yazmayı unutursan, eski andan bugüne geçen süre yeni değerin üstüne eklenir ve enerji bir anda dolar.
- `Math.max(0, ...)` sunucu saati geri alınırsa negatif süreyle enerjinin eksilmesini önler.
- Kütüphanenin kodu, kullanan scriptin başına eklenir. İki sonucu var: fonksiyonlar doğrudan çağrılır, ve adlar ortak bir alana düşer. Bu yüzden sabitler `ENERJI_` önekiyle başlıyor ve kütüphanede `main` yok.
- Her yetenek kendi maliyetini bilir, enerjiyi nasıl hesaplayacağını bilmez. Dolum hızını değiştirmek tek dosyada tek sayıdır.

## Kendini sına

1. Dolum hızını oyuncuya göre değiştir: state'te `enerji_hiz` varsa onu kullan. Hız değiştiği an ne yapmak gerekir? İpucu: önce eski hızla hesapla ve yaz.
2. Enerji 20'nin altına düşünce dolum iki katına çıksın. Bu artık tek bir çarpma değildir; iki parçalı hesap yaz.
3. Çubuğu sürekli görünür yap. Döngü kurmadan olur mu? Eşyanın `OnHolderTick` tetikleyicisine bak: [tutma tetikleyicileri](../../rehberler/esya-tetikleyici/tutma.md).
4. Kütüphaneyi `GlobalLibrary` yaparsan ne kazanır, ne kaybedersin? Cevabı [ayar dosyası](../../rehberler/temeller/ayar-dosyasi.md) tarifinden çıkar.

Kaynak scriptler: `sdaw.js`, `KafaEyByPolat.js`, [`codemanskilltree.js`](../../root-scripts/codemanskilltree/index.md)
