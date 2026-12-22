# Doku kütüphanesi ve script doku API'si

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](dokular-5.md) · [sonraki](dokular-7.md)

Yetki/kısıt: Lang metinlerinde komutun yetki seviyesi yazmıyor. Kod kontrolü `CommandTextures*.java` içinde yapılmadı.

## Arayüz nasıl çalışır

Doku kütüphanesi paneli sunucu sahibine dokuları yüklemek ve listelemek için bir panel sunar (`GuiTexturePanel`, dashboard içinde `GuiMappetDashboard` tarafından açılır).

- Başlık (lang `mappet.gui.textures.title`): "Texture library" (en_US) / tr_TR karşılığı `mappet.gui.textures.title` anahtarında.
- Üst bilgi metni: klasör yolu, dosya başına en çok boyut, kenar ve megapiksel; kütüphanedeki doku sayısı ve disk durumu.
- Yerel dosyalar ("Files on this computer") listesi, "Open folder" ve "Refresh" düğmeleri.
- Dokular sunucudan sayfa sayfa gelir (`PacketTextures`); yükleme `PacketTextureUploadBegin` / `Chunk` ile yapılır, durum `PacketTextureUploadStatus` ile döner.

Kaydetme: Panelde yapılan yükleme ve düzenleme sunucuya hemen gider. Ayrı bir "kaydet" adımı yok (kod incelenmedi).

## Sınırlar ve dikkat edilecekler

- `texture(id)` adres döner ama dokunun var olduğunu garanti etmez. Önce `isTextureReady` ya da `getTextureInfo` ile kontrol et.
- `loadTexture` istek hemen hazır olmaz. Script'in tek seferde `loadTexture` çağırıp hemen kullanması boş/eksik resim gösterir. Her tick ya da bir zamanlayıcıdan `isTextureReady` yokla.
- Başarısız istek sessizce düşmez: adres döner ama hazır olmaz. Sebep sunucu log'unda. Aynı adres bir dakika sonra yeniden denenir.
- İndirilen dokular disk sınırı dolunca silinir (en uzun süredir istenmeyen). Script yeniden ister, yeniden indirilir. `mappet/textures` klasöründeki dosyalar hiç silinmez.
- Aynı id farklı adresle `loadTexture` edilirse eskisinin yerine geçer.
- `getTextureInfo` bir kopya döner. Sonradan değişen doku için tekrar çağır.
