# Doku kütüphanesi ve script doku API'si

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](dokular-5.md) · [sonraki](dokular-7.md)

Komutlar:
- `/mp textures`: alt komutları listeler.
- `/mp textures refresh`: `mappet/textures` klasörünü kütüphaneyle karşılaştırır. Yeni ve değişen resimleri dönüştürür, silinmişleri düşürür. İş arka planda yapılır, sorunlar log'a yazılır.

Yetki: komut, öteki `/mp` komutları gibi yetki seviyesi 2 (operatör) ister. Kütüphane çalışmıyorsa ya da meşgulse hata verir.

## Arayüz nasıl çalışır

Doku kütüphanesi paneli sunucu sahibine dokuları yüklemek ve listelemek için bir panel sunar (`GuiTexturePanel`, dashboard içinde `GuiMappetDashboard` tarafından açılır).

- Panelin adı **Dokular**, başlığı "Doku kütüphanesi"dir. Kullanmak için Dokular izni gerekir.
- Üst bilgi metni: klasör yolu, dosya başına en çok boyut, kenar ve megapiksel; kütüphanedeki doku sayısı ve disk durumu.
- **Bu bilgisayardaki dosyalar** listesi ile **Klasörü aç**, **Yenile** ve **Dosya seç...** düğmeleri. Seçilen dosya, bir kimlik yazılıp **Yükle** düğmesiyle gönderilir. **Adresten yükle** bölümü bir internet adresini sunucuya indirtir.
- Dokular sunucudan sayfa sayfa gelir (`PacketTextures`); yükleme `PacketTextureUploadBegin` / `Chunk` ile yapılır, durum `PacketTextureUploadStatus` ile döner.

Kaydetme: Yükleme ve silme hemen sunucuya gider. Kare sayısı, kare süresi ve **Önceden yükle** seçeneği ise **Ayarları kaydet** düğmesine basınca gönderilir. Bu ayarlar yalnız dosyadan gelen dokularda değiştirilebilir, adresten indirilenlerde değiştirilemez.

## Sınırlar ve dikkat edilecekler

- `texture(id)` adres döner ama dokunun var olduğunu garanti etmez. Önce `isTextureReady` ya da `getTextureInfo` ile kontrol et.
