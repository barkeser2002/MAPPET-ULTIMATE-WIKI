# Panelde kaydetme, yedekler ve bozuk dosya kurtarma

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 7/8 · [önceki](kaydetme-yedekler-6.md) · [sonraki](kaydetme-yedekler-8.md)

## Arayüz nasıl çalışır

- Ekran: Mappet dashboard'u (`GuiMappetDashboard`) içindeki içerik panelleri. Panel başlığında (üst çubuk) sağda **Kaydet** düğmesi ve durum göstergesi bulunur.
- Düzen: sol tarafta içerik listesi (sidebar, `N` tuşuyla açılıp kapanır, `mappet.gui.panels.keys.toggle_sidebar`), üstte başlık ve yol (breadcrumb). Durum göstergesi yolun sağında, yer kalırsa çizilir; yol çok uzunsa gösterge gizlenir.
- Göstergeye renk noktası ve metin: yeşil = Kaydedildi, kırmızı = Kaydedilmedi, gri = Salt okunur.
- Durum her 750 ms'de bir yeniden hesaplanır (`STATUS_CHECK_MS`); kayıt, seçim ve yükleme sonrası hemen yenilenir.
- `Ctrl + S`: panelin `keyTyped` içinde yakalanır, metin alanına odaklı olsa bile çalışır. Kısayol tuşları listesinde "Kaydet" olarak görünür.
- Kaydet düğmesi yalnız panel düzenlenebilirse ve bir içerik seçiliyse etkindir.

## Sınırlar ve dikkat edilecekler

- "Kaydedildi" rozeti sunucu yanıtından önce yerelde görünür. Gerçek sonuç için bildirime (Kaydedildi / Kaydedilemedi) bakın.
- Hata bildirimi 8 sn görünür; sohbet mesajı da yazılır, çünkü panel kapalıyken ya da başka panelde iken de kayıt yapılmış olabilir.
- Sunucu `DENIED`, `LOCKED` ya da `FAILED` döndürürse değişiklik sunucuya yazılmamıştır; panel yalnız içerik listesini (`requestDataNames`) sunucuyla yeniden eşitler, içeriği otomatik geri yüklemez.
- Günlük zip alınmaması (disk dolu, `backups.keep` = 0, `mappet` klasörü yok) yalnız log satırıyla anlaşılır; oyun içinde uyarı yoktur.
- `.bak` yalnız bir önceki kaydı tutar. Aynı dosya iki kez kaydedilirse ondan önceki hal kaybolur; uzun süreli geri dönüş için günlük zip kullanılmalıdır.
