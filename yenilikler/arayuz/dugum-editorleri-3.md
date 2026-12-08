# Düğüm (node) editörleri: olay, fonksiyon ve diyalog

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](dugum-editorleri-2.md) · [sonraki](dugum-editorleri-4.md)

### Fonksiyon editörü (`GuiFunctionPanel`)

- Yeni görünüm: solda 280 piksel genişliğinde bir "metadata" sütunu, sağda grafik. Sütunda üç kart vardır:
  - "Genel" (`mappet.gui.functions.general`): imza, tür satırı (saf / eylem, dönüş değeri), açıklama.
  - "Arayüz" (`mappet.gui.functions.interface`): girdiler, çıktılar.
  - "Çalışma zamanı" (`mappet.gui.functions.runtime`): test verisi, saf fonksiyon ve eylem fonksiyonu düğmeleri.
- Düğüm paneli grafiğin sağ üstüne yaslanır, 255 piksel genişlikte, 10 piksel boşlukla. Kart görünümü `LookDraw.card` ile çizilir.
- Eski görünüm: sütun gradyan başlıklıdır, başlık alanında fonksiyon kimliği ve tür satırı yazılır. Düğüm paneli 255 piksel genişlikte, 16 piksel boşlukla.

### Düzen ve sıralama (grafik ızgarası)

- `GraphGrid` (yalnızca düz matematik) grafik ızgara çizgilerinin yerini hesaplar.
- Çizgi aralığı `BASE_STEP` = 32 grafik birimidir. Yakınlaştırıldıkça iki çizgi ekranda en az `MIN_PIXELS` = 12 piksel olacak şekilde aralık ikiye katlanır (en fazla 64 kez).
- Her 4. çizgi (`MAJOR_EVERY` = 4) daha koyu çizilir.
- Bir eksende en fazla `MAX_LINES` = 400 çizgi çizilir.
- Izgara yalnızca yeni görünümde farklı renkle çizilir (`GuiNodeGraph`, `newLook` dalı).

### Kaydetme

Kaydetme ve kayıt durumu üst çubukta, dashboard'un yeni görünüm çubuğunda yapılır (`GuiMappetDashboard` yorumu: "bar with the path and Save on top"). Olay editöründe Çalıştır düğmesi önce kaydeder, sonra `/mp event trigger <oyuncu-uuid> <olay-id>` komutunu gönderir. Fonksiyon editöründe Çalıştır, `/mp function debug <oyuncu-adı> <fonksiyon-id> [test verisi]` komutunu gönderir.
