# SSS: Script çalışmıyor

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 3/3 · [önceki](script-calismiyor-2.md)

## Değişikliği kaydettim ama eski hali çalışıyor

- Ayar dosyasında `Unique` açıksa (çoğu scriptte açıktır) script bir kez yüklenir ve bellekte tutulur. Dosyayı oyun dışında bir düzenleyiciyle değiştirdiysen Mappet bunu bir sonraki çalışmada fark edip yeniden yükler (`scripts.reload_on_change` ayarı açıksa; varsayılan açıktır). Ayar kapalıysa `/mp script reload ad` yaz; bu ayarın olmadığı eski sürümlerde sunucuyu yeniden başlat.
- Bir kütüphane scriptini değiştirdiysen onu kullanan scriptleri de yeniden kaydet: kütüphanenin kodu, kullanan script yüklenirken içine alınır.
- Doğru dosyayı düzenlediğinden emin ol: scriptler dünya klasöründe `mappet/scripts/` altındadır ve her dünyanın kendi klasörü vardır.

Panelden kaydetmek scripti baştan yükler; üst seviye değişkenlerde tutulan geçici veriler de sıfırlanır.
