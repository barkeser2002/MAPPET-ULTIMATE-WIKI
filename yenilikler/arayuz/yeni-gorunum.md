# Yeni görünüm (Stil A)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 1/6 · [sonraki](yeni-gorunum-2.md)

Mappet panelinin (Mappet dashboard) koyu, düz "Stil A" görünümü. Sol tarafta panel gezintisi, içerik listesi, üstte yol çubuğu ve Kaydet düğmesi vardır. Harita yapımcısı ve sunucu sahibi bu görünümle quest, event, script, UI vb. içerikleri düzenler. Oyuncu bu ayarı istemci tarafında değiştirir.

## Nasıl kullanılır

1. Ayarı aç/kapa: McLib ayar ekranında `gui.new_look` (Türkçe etiket: "Yeni görünüm"). Varsayılan `true` (açık).
2. Ayar değişince görünüm hemen değişmez. Panel bir sonraki açılışta yeniden kurulur (`GuiMappetDashboard.get()` içinde, ekran panel değilken).
3. Yeni görünümü kapatırsan eski düzen (sağda 20 px ikon çubuğu, 200 px kenar çubuğu) geri gelir.
4. Açık panelde kenar çubuğunu gizlemek için üst soldaki ok düğmesine ya da `N` tuşuna bas.
5. Kaydetmek için üstteki **Kaydet** düğmesine ya da `Ctrl + S` tuşuna bas (yazı yazarken de çalışır).

## Ekran düzeni

| Bölge | Konum | Ne var |
|---|---|---|
| Panel gezintisi | En solda, tam yükseklik | Panel adları (geniş ekran) ya da ikonlar (dar ekran), gruplar halinde |
| İçerik listesi | Gezintinin sağında, 180 px (`LIST_WIDTH`) | Klasörlü içerik listesi, arama, altta ekle / çoğalt / yeniden adlandır / sil düğmeleri |
| Üst çubuk | Liste sağında, 24 px yüksekliğinde | Ok düğmesi (sol), yol (ortada), durum (sağda), panel ikonları ve Kaydet (sağda) |
| Düzenleyici | Üst çubuğun altında, kalan alan | Panelin asıl içeriği |
