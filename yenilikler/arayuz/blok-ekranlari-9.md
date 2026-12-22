# Blok ekranları (tetikleyici, yayıcı, bölge, koşul modeli, özel işlevsellik, özel blok)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 9/9 · [önceki](blok-ekranlari-8.md)

## Sınırlar ve dikkat edilecekler

- Kaydetme noktası: tetikleyici, yayıcı ve özel işlevsellik ekranları yalnızca kapanınca sunucuya yazar. Sunucu yeniden başlatılırsa ya da bağlantı kesilirse açık ekrandaki değişiklik kaybolur.
- Koşul modeli paneli kapanınca yalnızca `wasOpened` true ise kaydeder.
- Yayıcıda "Yarıçap" 0'dan büyükse koşul yalnızca yarıçap içinde oyuncu varken denetlenir. Yarıçapta kimse yokken redstone sinyali son değerinde kalır; "Otomatik devre dışı bırak" açıksa kapatılır.
- Bölge ekranı ayrı bir yerde (Mappet paneli) açılır; bölge bloğunun kendi ekranı yoktur.
- Özel eşya/blok ekranı yalnızca elde özel blok eşyası varken açılır. Eşyanın NBT'sine yazar, dünyadaki blok ayrı bir yoldan güncellenir.
- Yeni ve eski görünüm arasında geçiş için oyun ekranı yeniden açılmalıdır (ayar değişince ekran kendiliğinden değişmez; dashboard yeniden kurulabilir).
