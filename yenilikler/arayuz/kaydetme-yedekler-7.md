# Panelde kaydetme, yedekler ve bozuk dosya kurtarma

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 7/8 · [önceki](kaydetme-yedekler-6.md) · [sonraki](kaydetme-yedekler-8.md)

- Dosya hiç yoksa ya da okunamıyorsa (izin, disk hatası) hiçbir şey taşınmaz; sonuç `NONE`.
- Kurtarma kullanıldığında sunucu konsoluna ve dünya loguna bir satır yazılır ve çevrimiçi operatörlere mesaj gider (`mappet.info.data.recovered`: "içerik dosyası bozuktu. Mappet onu kenara aldı, varsa yedeğini kullandı; ayrıntı sunucu logunda.").
- Aynı satır 10 dakikada bir kez bildirilir (`RecoveryNotices.REPEAT_AFTER_MILLIS`). Yeni dünya açılınca bildirim geçmişi sıfırlanır (`RecoveryNotices.forget`).
- Kullanılan yerler: `BaseManager.getCached` → `NBTToJsonLike.readRecovering` (içerik dosyaları), `States` (durum dosyaları) ve `ServerSettings` (sunucu ayarları) aynı `readRecovering` ile, `ScriptManager` (script kodu; boş dosyada `.bak` kullanılır).

## Arayüz nasıl çalışır

- Ekran: Mappet dashboard'u (`GuiMappetDashboard`) içindeki içerik panelleri. Yeni görünümde (`gui.new_look`) üst çubuğun sağında **Kaydet** düğmesi ve durum göstergesi bulunur; eski görünümde ikisi de yoktur, `Ctrl + S` çalışır.
- Düzen: sol tarafta içerik listesi (sidebar, `N` tuşuyla açılıp kapanır, `mappet.gui.panels.keys.toggle_sidebar`), üstte başlık ve yol (breadcrumb). Durum göstergesi yolun sağında, yer kalırsa çizilir; yol çok uzunsa gösterge gizlenir.
- Göstergede renkli nokta ve metin vardır: yeşil = Kaydedildi, turuncu = Kaydedilmedi, gri = Salt okunur.
- Durum her 750 ms'de bir yeniden hesaplanır (`STATUS_CHECK_MS`); kayıt, seçim ve yükleme sonrası hemen yenilenir.
- `Ctrl + S`: panelin `keyTyped` içinde yakalanır, metin alanına odaklı olsa bile çalışır. Kısayol tuşları listesinde "Kaydet" olarak görünür.
- Kaydet düğmesi yalnız panel düzenlenebilirse ve bir içerik seçiliyse etkindir.
