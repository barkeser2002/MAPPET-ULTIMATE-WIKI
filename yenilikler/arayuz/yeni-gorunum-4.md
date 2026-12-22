# Yeni görünüm (Stil A)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](yeni-gorunum-3.md) · [sonraki](yeni-gorunum-5.md)

- "Kaydedilmedi" kontrolü en fazla 750 ms'de bir yapılır (`STATUS_CHECK_MS`). Kayıt sonucu gelince kontrol hemen yenilenir.
- Kaydet düğmesi: `mappet.gui.panels.keys.save` = "Kaydet". 50 x 18 px, üst çubuğun sağında. Yetki yoksa ya da içerik seçili değilse pasif olur.
- Kaydet, `saveNow()` çağırır: değişiklik yoksa "Kaydedilecek değişiklik yok" bildirimi (1,5 sn) çıkar. Değişiklik varsa sunucuya gönderilir; sunucu cevabı "Kaydedildi: <ad>" (yeşil, 1,5 sn) ya da hata (kırmızı, 8 sn) olarak gösterilir.
- Sunucu kaydı reddederse durum "Kaydedilmedi" kalır ve liste sunucuyla yeniden eşitlenir.
- Kaydet sırasında veri aynıysa (`SaveTracker`) gönderilmez.

## Soldaki liste

- Genişlik 180 px (`GuiMappetDashboardPanel.LIST_WIDTH`), arka plan `LookColors.LIST`, sağında 1 px çizgi.
- Üstte içerik listesi (klasörlü, arama destekli). Altta, listenin sağına hizalı 4 düğme: ekle, çoğalt, yeniden adlandır, sil. Klasör ekleme ve klasörün adını değiştirme, ekle ve yeniden adlandır düğmelerinin sağ tık menüsündedir.
- Liste sütunu ekranın üstünden altına kadar uzanır, en üstünde panelin adı yazar. Üst çubuk listenin sağından başlar; liste gizlenince tüm genişliği kaplar.

## Kısayollar

| Tuş | İşlev | Kapsam |
|---|---|---|
| `Ctrl + S` | Kaydet (Shift ya da Alt ile birlikte değil) | Mappet paneli, yazı yazarken de |
| `N` | Kenar çubuğunu aç/kapa | Mappet paneli |
| Numpad `0` - `9` | İlk on panelin açılışı | Gezinme; McLib verir |

- Tuşlar "Mappet paneli kısayol tuşları" kategorisinde listelenir (`mappet.gui.panels.keys.category`), tuş yardımı ekranında görünür.
- Kaydet ve kenar çubuğu kısayolları eski görünümde de çalışır (`Ctrl + S` `keyTyped()` içinde).
