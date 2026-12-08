# Doku kütüphanesi ve script doku API'si

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](dokular-4.md) · [sonraki](dokular-6.md)

- Kütüphanedeki resimler McLib'in doku seçicisinde de listelenir (`MappetTextureTree`). Oyuncu bunları elle seçebilir.
- Script API'nin kendi doc'u "UI resmi, morph skin'i, HUD sprite'ı" dediği için bu üçü hedeflenmiştir. Her üç yerin adresi ayrı ayrı doğrulanmadı.

## Ayarlar ve komutlar

Ayarlar `Mappet.java` içinde okunur. Ayar ekranında kategori `textures`. Sunucu açılırken uygulanır (bazıları değişince dokular yeniden denetlenir).

| Ayar yolu | Tür | Varsayılan | Aralık | Ne için |
|---|---|---|---|---|
| `textures.max_file_mb` | tam sayı | 8 | 1–64 | En büyük resim dosyası, MB |
| `textures.max_side` | tam sayı | 4096 | 16–8192 | En büyük kenar, piksel (animasyonda bir kare) |
| `textures.max_megapixels` | tam sayı | 8 | 1–64 | Bir dokudaki toplam piksel, milyon (tüm kareler) |
| `textures.max_downloads_mb` | tam sayı | 1024 | 64–65536 | `loadTexture` indirmeleri için disk, MB |
| `integrations.allow_lan_sound_urls` | açık/kapalı | kapalı | — | Yerel ağ adreslerine izin |
| `audio.allowed_hosts` | metin | boş | — | İndirme alan adı listesi (virgüllü). Boşsa her genel adres kabul edilir |

Not: `max_side` ve `max_megapixels` kodda `builder.getInt` ile yazılmıştır. Kategori `textures` olarak kalır (kod yapısından çıkarıldı).

Komut: `mp textures` alt komutları. Lang dosyasına göre:
- `mp textures` (yardım): kütüphanenin ne tuttuğunu anlatır.
- `mp textures refresh`: `mappet/textures` klasörünü kütüphaneyle karşılaştırır. Yeni ve değişen resimleri dönüştürür, silinmişleri düşürür. İş arka planda yapılır, sorunlar log'a yazılır.

Yetki/kısıt: Lang metinlerinde komutun yetki seviyesi yazmıyor. Kod kontrolü `CommandTextures*.java` içinde yapılmadı.
