# SSS: Script çalışmıyor

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 3/3 · [önceki](script-calismiyor-2.md)

## Değişikliği kaydettim ama eski hali çalışıyor

- Ayar dosyasında `Unique` açıksa (çoğu scriptte açıktır) script bir kez yüklenir ve bellekte tutulur. Dosyayı oyun dışında bir düzenleyiciyle değiştirdiysen sunucu eldeki kopyayı çalıştırmayı sürdürür. Scripti Mappet panelinde açıp kaydet ya da sunucuyu yeniden başlat.
- Bir kütüphane scriptini değiştirdiysen onu kullanan scriptleri de yeniden kaydet: kütüphanenin kodu, kullanan script yüklenirken içine alınır.
- Doğru dosyayı düzenlediğinden emin ol: scriptler dünya klasöründe `mappet/scripts/` altındadır ve her dünyanın kendi klasörü vardır.

Panelden kaydetmek scripti baştan yükler; üst seviye değişkenlerde tutulan geçici veriler de sıfırlanır.
