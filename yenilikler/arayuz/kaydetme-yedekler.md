# Panelde kaydetme, yedekler ve bozuk dosya kurtarma

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 1/8 · [sonraki](kaydetme-yedekler-2.md)

Harita yapımcısı dashboard panelinde bir içeriği (görev, script, durum vb.) düzenlediğinde değişikliğin sunucuya gidip gitmediğini gösterir, sunucunun kaydı onaylamasını bekler ve başarısız olursa haber verir. Sunucu tarafında her kayıt dosyaya atomik olarak yazılır, bir önceki hali `.bak` olarak tutulur ve günlük dünya yedeği alınır. Bozuk bir dosya açılırken `.bak` yedeğinden kurtarılır. Son kullanıcı ayarı yoktur; yedek sayısı sunucu sahibinin ayarıdır.

## Nasıl kullanılır

- Panelde bir girdi seçtiğinde, yeni girdi eklediğinde, paneli ya da dashboard'u kapattığında değişiklikler otomatik kaydedilir (`save()` çağrılır).
- Elle kaydetmek için: `Ctrl + S` (yazı yazarken de çalışır) veya yeni görünümde panelin üst çubuğundaki **Kaydet** düğmesi (`mappet.gui.panels.keys.save`).
- Değişiklik yoksa kaydetme gönderilmez; Ctrl+S bunu "Kaydedilecek değişiklik yok" notuyla bildirir.
- Kayıt sonucu editörün altında kısa bir bildirimle görünür; hata varsa sohbete de yazılır. Kayıt durumu üst çubukta durur (aşağıdaki tablo).

| Gösterge / mesaj | Ne zaman | Dil anahtarı (tr_TR) |
|---|---|---|
| `Kaydedildi` (yeşil nokta) | Yerel hal sunucudakiyle aynı | `mappet.gui.panels.status.saved` |
| `Kaydedilmedi` (turuncu nokta) | Yerel hal sunucudakinden farklı | `mappet.gui.panels.status.unsaved` |
| `Salt okunur` | Panelin düzenleme yetkisi yok | `mappet.gui.panels.status.read_only` |
| `Kaydedildi: <ad>` (yeşil bildirim, 1.5 sn) | Sunucu `SAVED` döndü | `mappet.gui.panels.save.saved` |
| `Kaydedilemedi (<ad>): <neden>` (kırmızı, 8 sn) | Sunucu hata döndü | `mappet.gui.panels.save.error` |
| `Kaydedilecek değişiklik yok` (gri, 1.5 sn) | Ctrl+S ama değişiklik yok | `mappet.gui.panels.save.unchanged` |
