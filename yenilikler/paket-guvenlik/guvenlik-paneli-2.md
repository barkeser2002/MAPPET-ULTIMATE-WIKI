# Güvenlik paneli, izinler ve oturum onayı

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 2/9 · [önceki](guvenlik-paneli.md) · [sonraki](guvenlik-paneli-3.md)

## Düzen

- **Yeni görünüm** (`GuiMappetDashboard.isNewLookEnabled()` açıksa): üstte 24 px'lik çubuk. Sol tarafta yol (`Güvenlik > Sekme > Kullanıcı`, `SecurityLook.breadcrumb`). Sağda sekmeler, ardından yenile ve kaydet düğmeleri. Kullanıcı listesi sol kolonda; sağda düz kartlar ve başlıklar.
- **Eski görünüm**: başlık ve alt yazı solda üstte; sağ üstte yenile, kaydet, `+` (kullanıcı ekle) ve `-` (seçili kullanıcıyı kaldır) simgeleri; sekme seçici (`GuiCirculateElement`) altta.
- Kullanıcı satırının sağındaki renkli kare rolü gösterir (`SecurityLook.roleColor`): kara liste kırmızı, owner altın, tam yetki mor, yönetici mavi, yalnız denetim turkuaz. Kara liste en önce gelir, sonra owner, tam yetki, yönetici, denetim sırasıyla.

## Yetkiler sekmesi

- Sol kolon: kullanıcı listesi. Bir kullanıcı seçilince sağda yetki kutuları açılır.
- Sağ bölme, yetki gruplarına ayrılır (başlık anahtarı → yetkiler):
  - `quick_roles`: tüm yetkiler, yönetici
  - `core_access`: panel erişimi, güvenlik menüsü, denetim görme, loglar
  - `builders_runtime`: arayüz düzenleyici, HUD, videolar (1.3.38), scriptler, fonksiyonlar, bloklar, scriptli eşyalar
  - `story_world`: diyaloglar, bölgeler, koşul modelleri, NPC'ler, fraksiyonlar, görev zincirleri
  - `content_editors`: sunucu ayarları, üretim, görevler, olaylar, sesler, dokular, modeller (1.3.38), boyutlar
