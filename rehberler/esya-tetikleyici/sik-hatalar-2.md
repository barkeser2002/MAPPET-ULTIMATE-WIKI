# Rehber: Scriptli eşyalarda sık hatalar

[← Scriptli eşyalar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](sik-hatalar.md)

## Çoğaltılmış script

Aynı işi yapan script, yalnızca bir sayı değişsin diye başka adla kopyalanmış: arşivdeki eşyalar `voidlarhasar.js`, `Voidlarhasar.js` ve `sarphasar.js` dosyalarını ayrı ayrı çağırıyor. Bir hata düzeltildiğinde kopyalar eski kalır. Tek dosya ve `CustomData` ile ayar göndermek bunu çözer, bkz. [scripti eşyaya bağlama](scripti-baglama.md).

Yalnızca harf büyüklüğüyle ayrılan iki dosya adı (`voidlarhasar.js` ve `Voidlarhasar.js`) ayrıca risklidir: Windows'ta aynı klasörde ikisi birlikte duramaz, sunucu Linux'a taşınırsa da hangisinin çağrıldığı karışır.

## Bekleme süresi olmayan yetenek

Komut ve morph bloklarının bekleme süresi yoktur; oyuncu tuşa bastıkça çalışır. Sunucu kuralları çoğu yetenek için süre ve tekrar sınırı koyuyor. Sınırı oyuncunun insafına bırakmak yerine yeteneği script bloğuna taşı ve [bekleme süresi](../zamanlama/bekleme-suresi.md) kalıbını kullan. Uygulaması: [çalışma B4](../../calismalar/baslangic/bekleme-sureli-sifa.md).

## Kurmadan önce kontrol listesi

- Sağ tık yeteneği üç tetikleyicide de var mı?
- Komutlar sohbette denendi mi?
- Verilen her kalıcı etkinin geri alınma yolu var mı?
- Vuruş tetikleyicisinde hedef doğru kişi mi?
- Eşya başka oyuncunun elinde de doğru çalışıyor mu?

Kaynak scriptler: `voidlarhasar.js`, `Voidlarhasar.js`, `sarphasar.js`
