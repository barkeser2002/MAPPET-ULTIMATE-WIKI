# Doku kütüphanesi ve script doku API'si

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](dokular-2.md)

Sunucunun doku kütüphanesi, dünyanın `mappet/textures` klasöründeki resimleri ve script'lerin `loadTexture` ile indirttiği resimleri tutar. Harita yapımcısı, script'lerle bir resmi UI'da, morph'ta ya da HUD'da kullanmak için bu API'yi kullanır. Sunucu sahibi indirme ve dönüştürme sınırlarını McLib ayar ekranının `textures` (Dokular) bölümünden belirler.

## Nasıl kullanılır

1. Resmi dünyanın `mappet/textures` klasörüne koy (`.png`, `.jpg`, `.jpeg` ya da `.gif`). Sunucu bunu tarar ve kütüphaneye alır. Tarama sonrası komutla yenilenebilir (aşağıdaki komut tablosu).
2. Ya da script ile bir internet adresinden indir: `mappet.loadTexture(id, url)`. İndirme arka planda yapılır, hemen dönüş değeri gelir.
3. `mappet.isTextureReady(id)` ile hazır olup olmadığını kontrol et.
4. Dönen adresi (`mp.tex:...`) bir UI resmine, morph'un skin'ine ya da HUD sprite'ına ver.
5. Animasyon ya da boyut gerekiyorsa `mappet.getTextureInfo(id)` ile bilgi al.

## Id ve adres biçimi

`TextureIds.normalize` kuralları (kod):

| Kural | Değer |
|---|---|
| Klasör yolu | Dünyanın `mappet/textures` klasörüne göre yol |
| Büyük harf | Küçük harfe çevrilir (`Maske.JPG` → `maske`) |
| Uzantı | Kaynak uzantısı (`.png`, `.jpg`, `.jpeg`, `.gif`) silinir, sonuna her zaman `.png` eklenir |
| Karakterler | Yalnız `a-z`, `0-9`, `_`, `-`, `.` ve `/` |
| Segment | Boş segment yok, segment nokta ile başlayamaz (`.`, `..`, gizli dosya yok) |
| Uzunluk | En çok 96 karakter (`TextureIds.MAX_LENGTH`) |
| Yasak id | `invalid.png`. Geçersiz id'nin adresi `mp.tex:invalid.png` olur |

Adres biçimi: `mp.tex:` + id. Örnek: `doom/Maske.jpg` → id `doom/maske.png` → adres `mp.tex:doom/maske.png`.
