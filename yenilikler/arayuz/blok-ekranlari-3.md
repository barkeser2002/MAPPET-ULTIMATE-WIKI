# Blok ekranları (tetikleyici, yayıcı, bölge, koşul modeli, özel işlevsellik, özel blok)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 3/9 · [önceki](blok-ekranlari-2.md) · [sonraki](blok-ekranlari-4.md)

- Tetikleyici, yayıcı ve özel işlevsellik ekranları kapanınca (`closeScreen`) kendi paketini sunucuya gönderir. Değişiklik ancak ekran kapanınca kaydedilir.
- Özel işlevsellik ekranındaki koşul modeli düğmesi, önce ekranın verisini kaydeder (`buildSavePacket` + `setOpenConditionModel(true)`), sonra ekranı kapatır. Sunucu koşul modelini ayrı bir `PacketEditConditionModel` ile Mappet paneline açar.
- Özel eşya/blok ekranı (`GuiCustomBlockScreen`) değişiklikleri hemen eşyanın NBT'sine yazar (`saveLocalProps`). Kapanınca ayrıca `PacketCustomBlockInfo` gönderir.

## Nasıl kullanılır

1. Yaratıcı modda, ayarlanacak bloğa sağ tıkla (tetikleyici ve özel işlevsellik için sneak basılı tutma).
2. Ekran açılır. Alanları değiştir.
3. ESC ile kapat. Değişiklik bu anda sunucuya gider.

Tetikleyici bloğu:
- "Sol tıklamada olayı tetikle" (`left`) ve "Sağ tıklamada olayı tetikle" (`right`) tetikleyicileri (`GuiTriggerElement`).
- "Çarpışabilir" (`collidable`) anahtarı.
- "Sınırlayıcı kutu" (bounding box): 1. konum ve 2. konum (0 ile 1 arası, 0.05 adımlı). Merkez ve Sıfırla düğmeleri ya da bağlam menüsü.

Yayıcı:
- "Sinyal koşulu" (`GuiCheckerElement`).
- "Yarıçap" (`radius`, alt sınır 0), "Güncelleme sıklığı" (`update`, alt sınır 1, tam sayı).
- "Otomatik devre dışı bırak" (`disable`).

Özel işlevsellik: yukarıdaki üç bölüm (bölge, tetikleyici, yayıcı) ve koşul modeli bölümü tek ekranda.
