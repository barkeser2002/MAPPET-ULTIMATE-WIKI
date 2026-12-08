# Blok ekranları (tetikleyici, yayıcı, bölge, koşul modeli, özel işlevsellik, özel blok)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 7/8 · [önceki](blok-ekranlari-6.md) · [sonraki](blok-ekranlari-8.md)

## Arayüz nasıl çalışır

- Yeni görünüm (`BlockScreenLook`): koyu zemin, üstte 24 px çubuk (yol: "Tetikleyici blok / x, y, z"), ortada en fazla 420 (yayıcı, tetikleyici), 480 (özel işlevsellik), 560 (özel blok, Genel sekmesi) piksel genişliğinde kart kolonu. Düğmeler düz (`GuiLookButton`).
- Eski görünüm: `GuiCollapseSection` ve `Elements` ile düzen. Ekran açılırken `newLook` değişkenine göre iki yoldan biri seçilir; ayar sonradan değişirse ekran değişmez.
- Yeni görünümde tetikleyici bloğu iki kart (sol, sağ) ve bir "Sınırlayıcı kutu" kartı gösterir. Merkez / Sıfırla düğmeleri kartın altında ve bağlam menüsünde de vardır.
- Yayıcı: "Sinyal koşulu" kartı, altında "Sinyal ayarları" kartı (yarıçap, güncelleme sıklığı, otomatik devre dışı).
- Özel işlevsellik: Bölge, Tetikleyici, Sınırlayıcı kutu, Yayıcı, Koşul Modeli kartları. Koşul modeli kartında "Panelde Koşul Modeli düzenleyicisini aç" düğmesi vardır.
- Koşul modeli paneli (`GuiConditionModelPanel`): sol kenar çubuğu (N tuşu, "Kenar çubuğunu aç/kapat") bloklar listesi; sağda model listesi (ekle, kaldır, yukarı, aşağı) ve blok ayarları (`frequency`, global, gölge). Kapanınca (`close`) ve kayıtlı blok varsa `PacketEditConditionModel` gönderilir.
- Özel eşya/blok ekranında Tab tuşu sekmeleri döndürür.
