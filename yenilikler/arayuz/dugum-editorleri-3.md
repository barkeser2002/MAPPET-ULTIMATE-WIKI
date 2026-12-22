# Düğüm (node) editörleri: olay, fonksiyon ve diyalog

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](dugum-editorleri-2.md) · [sonraki](dugum-editorleri-4.md)

### Olay editörü (`GuiEventPanel`)

- Yeni görünüm: grafik tüm alanı kaplar. Düğüm paneli sağ kenara yaslanır, genişliği `GuiNodePanel.COLUMN_WIDTH` = 250 piksel, üst kenardan başlar, sol kenarında ince çizgi vardır.
- Eski görünüm: düğüm paneli 240 piksel genişliğinde, 16 piksel boşlukla sağa yaslanır.
- Grafik `newLook(this.newLook)` ile yeni görünüme geçirilir.

### Fonksiyon editörü (`GuiFunctionPanel`)

- Yeni görünüm: solda 280 piksel genişliğinde bir "metadata" sütunu, sağda grafik. Sütunda üç kart vardır:
  - "Genel" (`mappet.gui.functions.general`): imza, tür satırı (saf / eylem, dönüş değeri), açıklama.
  - "Arayüz" (`mappet.gui.functions.interface`): girdiler, çıktılar.
  - "Çalışma zamanı" (`mappet.gui.functions.runtime`): test verisi, saf fonksiyon ve eylem fonksiyonu düğmeleri.
- Düğüm paneli grafiğin sağ üstüne yaslanır, 255 piksel genişlikte, 10 piksel boşlukla. Kart görünümü `LookDraw.card` ile çizilir.
- Eski görünüm: sütun gradyan başlıklıdır, başlık alanında fonksiyon kimliği ve tür satırı yazılır. Düğüm paneli 255 piksel genişlikte, 16 piksel boşlukla.

### Düzen ve sıralama (grafik ızgarası)

- `GraphGrid` (yalnızca düz matematik) grafik ızgara çizgilerinin yerini hesaplar.
- Çizgi aralığı `BASE_STEP` = 32 grafik birimidir. Uzaklaştırıldıkça, iki çizgi arası ekranda 12 pikselin (`MIN_PIXELS`) altına inmesin diye aralık ikiye katlanır (en fazla 64 kez).
- Her 4. çizgi (`MAJOR_EVERY` = 4) daha koyu çizilir.
- Bir eksende en fazla `MAX_LINES` = 400 çizgi çizilir.
- Izgara yalnızca yeni görünümde farklı renkle çizilir (`GuiNodeGraph`, `newLook` dalı).
