# Yeni sürüm: Hazırlık ve ayarlar

[← Yeni sürüm rehberi](index.md) · [← Master](../wiki.md)

Denemeye başlamadan önce sunucuda ve istemcide şu ayarları kontrol et. Hiçbiri zorunlu değil, ama her özelliği ayrı ayrı kapatıp açabilirsin.

1. Sürümün v1.2.451 veya üstü olduğunu kontrol et. Otomatik güncelleme kapalıdır; yeni sürümü sen dağıtırsın.
2. Dünyayı aç, sunucu konsolunda `/mp pack export yedek` ile mevcut içeriğinin bir yedeğini al. Yedek `<dünya>/mappet-packs/yedek.zip` olarak düşer. Ayrıntı: [paketler](paketler.md).
3. Oyun içinde Mappet ayarlarının GUI bölümünde şu iki ayarı gör:

| Ayar | Ne yapar | Varsayılan |
|---|---|---|
| `gui.new_look` | Yeni koyu arayüzü (Stil A) açar. Kapatırsan eski görünüm gelir; panel bir sonraki açılışında değişir. | Açık |
| `gui.dialogue_typewriter` | Diyalog metinlerini harf harf yazar (yalnızca yeni görünümde). | Açık |

## Sunucu tarafı

Ses ve doku ayarları sunucu tarafındadır:

- Ses bölümü: `audio.max_uploads_mb` (yüklenen sesler için disk, 1024) ve `audio.max_downloads_mb` (adreslerden indirilen sesler, 2048).
- Doku bölümü: `textures.max_file_mb` (8), `textures.max_side` (4096), `textures.max_megapixels` (8).
- Bir doku oyuncu girer girmez insin diye Dokular panelinde **Önceden yükle** işaretlenir ve **Ayarları kaydet**'e basılır; dokunun ayar dosyasına `"preload": true` yazılır.

Bu sınırlar sunucu açılırken okunur; değiştirdiysen sunucuyu yeniden başlat.
