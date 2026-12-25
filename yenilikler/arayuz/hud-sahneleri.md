# HUD sahneleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](hud-sahneleri-2.md)

HUD sahnesi, oyuncunun ekranında dünyanın üstünde duran bir ya da birden çok morph'tan oluşur. Harita yapımcısı sahneyi panelden hazırlar, sunucu sahibi ya da script onu oyuncuya gösterir ve kapatır. Yeni görünümde (Aralık 2026) panel, sahne ve morph alanlarını kartlara ayırır.

## Nasıl kullanılır

1. Mappet panelini aç, sol listeden **HUD sahneleri** (`mappet.gui.panels.huds`) bölümüne geç.
2. Yeni bir sahne oluştur ya da mevcut olanı seç. Sahnenin dosya adı, oyuncu tarafında **kimlik (id)** olarak kullanılır.
3. Sahne kartında görüş alanını, F1'de gizle ve genel ayarlarını yaz.
4. Morph kartının başlığındaki düğmeyle **HUD morph'ları** listesini aç. Buradan morph ekle, kopyala, yapıştır ya da kaldır.
5. Listeden bir morph seç. Morph kartında morph'un adı, morph düzenleyici, ortografik ayarlar ve sona erme değeri görünür.
6. Ekranın altındaki dönüşüm kartıyla morph'un konumunu, ölçeğini ve dönüşünü ayarla.
7. Sahneyi oyuncuya göstermek için script kullan (aşağıdaki Script API bölümü) ya da `/mp hud setup` komutunu kullan. Adım adım: [HUD rehberi](../../rehberler/arayuz/hud.md).

## Script API

`IScriptPlayer` arayüzünde HUD metotları `/* HUD scenes API */` başlığı altındadır. Uygulama `ScriptPlayer` sınıfındadır ve `Character` üzerinden çalışır.

### `setupHUD(String id)` — `IScriptPlayer` (oyuncu)

Kimliği `id` olan sahneyi oyuncuya gösterir ve oyuncunun açık HUD listesine ekler. Sahne `Mappet.huds.load(id)` ile yüklenemezse `false` döner. Sahne zaten açıksa baştan başlatılır.
- Dönüş: `true` (sahne yüklendi), `false` (sahne yok).
- Sahne `global` ise oyuncuyla aynı dünyadaki (boyuttaki) diğer oyunculara da gösterilir. Başka boyuttaki oyuncular görmez.
