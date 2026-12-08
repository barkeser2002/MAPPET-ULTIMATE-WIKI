# Yeni görünüm (Stil A)

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 6/6 · [önceki](yeni-gorunum-5.md)

## Arayüz nasıl çalışır

- Panel iki yoldan kurulur: `isNewLook()` true ise `GuiMappetNavigation` (gezinme) ve yeni düzen kullanılır; değilse McLib'in `GuiDashboardPanels` ve eski düzen.
- `GuiMappetDashboardPanel` yapıcısında `newLook` bayrağı alınır. Yeni görünümde `header` (üst çubuk), `saveButton`, `toggleSidebar` oluşturulur; `iconBar` (panelin kendi düğmeleri) Kaydet'in soluna dizilir.
- Çizim: yeni görünümde `drawNewLook()` (üst çubuk, durum, yol), sonra panelin içeriği. Gezinme arka planı panelin arkasına `prepend` ile çizilir.
- Düzen `applyNewLayout()` ile hesaplanır; kenar çubuğu gizlenince genişlik 0 olur.
- Gezinme düzeni `NavLayout.compute()` ile (ekran genişliği/yüksekliği, grup, sıra, görünürlük) hesaplanır ve panel görünürlüğü değişince yenilenir.

## Sınırlar ve dikkat edilecekler

- Ayar değişince dashboard hemen değişmez; panel açıkken yeniden kurulmaz (kullanıcının imleci kaybolmasın diye).
- Yeni panel eklenirse `placePanels()` içinde grubu ve sırası da verilmelidir; verilmezse grup "bilinmeyen" olarak en sona gider.
- Dar ekranda panel sayısı çok fazlaysa satırlar 12 px'e kadar küçülür; daha da kısa ekranda taşma olabilir.
- Yol çubuğu ve durum yazısı, sığmadığında kısalır ya da gizlenir.
- Kaydedilmedi kontrolü panel kendi değişikliklerini `hasUnsavedChanges()` ile bildirmezse yanlış çıkabilir (bu iş alt panellerde yapılır).
