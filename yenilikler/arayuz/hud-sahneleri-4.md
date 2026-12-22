# HUD sahneleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](hud-sahneleri-3.md)

**Eski görünüm.** Alanlar dünyanın üstünde durur: sol altta 130 piksel genişliğinde sütun (sahne ve morph alanları), ortada altta dönüşüm paneli, sol üstte morph düğmesi.

**Morph listesi (üstte açılan panel).** Başlığı "HUD morph'ları" (`mappet.gui.huds.overlay.title`). Yeni görünümde başlık çubuğu 28 piksel yüksekliktedir. Sağ tık menüsünde şu metinler vardır: "HUD morph ekle", "Bu HUD morph'unu kopyala", "Kopyalanan HUD morph'unu yapıştır", "Bu HUD morph'unu kaldır".

**Kaydetme.** Alanlar değiştikçe değerler doğrudan `HUDScene` ve `HUDMorph` nesnesine yazılır. Kayıt bütün içerik panellerinde ortaktır (`GuiMappetDashboardPanel`): `Ctrl+S` ya da yeni görünümdeki **Kaydet** düğmesi hemen kaydeder; başka sahneye geçince, panel değişince ve dashboard kapanınca da kaydedilir. İçerik değişmediyse sunucuya bir şey gönderilmez.

## Sınırlar ve dikkat edilecekler

- `changeHUDMorph` ile verilen `morph` `null` ise hiçbir şey olmaz; hata da verilmez.
- `changeHUDMorph` yalnız oyuncunun listesinde zaten açık olan sahnede kalıcı değişiklik yapar. Açık olmayan sahneye yazılan değişiklik istemciye gider ama kalıcı kalmaz.
- Genel (`global`) bir sahneyi açmak, kapatmak ya da değiştirmek aynı dünyadaki (boyuttaki) diğer oyuncuları da etkiler.
- Sahne dosyası bulunamazsa `setupHUD` yalnızca `false` döner, ekrana ya da loga bir şey yazmaz. Dönüş değerini script'te denetleyin.
- Yeni görünümde sahne ve morph kartları birbirine bağlı alanlardır; morph seçilmediğinde morph alanları gizlenir ve yerine açıklama yazısı gelir.
- Sahne alanı boşsa (`HUDStage.render`) hiçbir OpenGL durumu değiştirilmez; boş sahneler performansı etkilemez.
