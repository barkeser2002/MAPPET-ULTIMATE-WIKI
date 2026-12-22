# HUD sahneleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](hud-sahneleri-3.md)

**Kaydetme.** Alanlar değiştikçe değerler doğrudan `HUDScene` ve `HUDMorph` nesnesine yazılır. Kayıt bütün içerik panellerinde ortaktır (`GuiMappetDashboardPanel`): `Ctrl+S` ya da yeni görünümdeki **Kaydet** düğmesi hemen kaydeder; başka sahneye geçince, panel değişince ve dashboard kapanınca da kaydedilir. İçerik değişmediyse sunucuya bir şey gönderilmez.

## Sınırlar ve dikkat edilecekler

- `changeHUDMorph` ile verilen `morph` `null` ise hiçbir şey olmaz; hata da verilmez.
- `changeHUDMorph` yalnız oyuncunun listesinde zaten açık olan sahnede kalıcı değişiklik yapar. Açık olmayan sahneye yazılan değişiklik istemciye gider ama kalıcı kalmaz.
- Genel (`global`) bir sahneyi kapatmak ya da değiştirmek diğer tüm oyuncuları da etkiler.
- Sahne dosyası bulunamazsa `setupHUD` `false` döner; `mappet.error.hud.missing` hata metni ("HUD sahnesi bulunamadı") ile belirtilir.
- Yeni görünümde sahne ve morph kartları birbirine bağlı alanlardır; morph seçilmediğinde morph alanları gizlenir ve yerine açıklama yazısı gelir.
- Sahne alanı boşsa (`HUDStage.render`) hiçbir OpenGL durumu değiştirilmez; boş sahneler performansı etkilemez.
