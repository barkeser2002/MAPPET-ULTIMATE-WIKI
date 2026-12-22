# Script dosyası ve panel ayarları

[← Nashorn script motoru](index.md) · [← Master](../wiki.md)

Parça 1/6 · [sonraki](script-dosyasi-2.md)

Script dosyası, `.js` uzantılı bir kod dosyasıdır ve tetikleyicilerden, komutlardan ya da başka scriptlerden çalıştırılır. Harita yapımcısı kodu panelde yazar, kütüphane ve ayarları aynı panelden yönetir. Sunucu sahibi `/mp script` komutlarıyla scriptleri çalıştırıp yeniden yükleyebilir.

## Nasıl kullanılır

1. Dashboard'da **Scriptler** panelini aç ve sol listeden bir script seç, ya da yeni script ekle (uzantı verilmezse `.js` eklenir).
2. Kodu editöre yaz. Yeni script `function main(c) { ... }` iskeletiyle açılır.
3. Script listesinin altındaki **Script ayarları** kartında iki anahtarı ayarla (eski görünümde kart çerçevesi yoktur, anahtarlar yine listenin altındadır):
   - **Benzersiz** (`unique`)
   - **Genel kütüphane** (`globalLibrary`)
4. Kütüphane listesini açmak için araç çubuğundaki **Kütüphaneleri yönet...** (`Icons.MORE`) düğmesine bas. Ekranda başlığı "Script kütüphaneleri" olan bir liste açılır. Sağ tık menüsünden **Kütüphane ekle...** ile başka bir script seçilir ya da **Bu kütüphaneyi kaldır** ile çıkarılır.
5. Kodu **Ctrl + S** ya da **Kaydet** düğmesiyle kaydet. Editörde yazılı ama kaydedilmemiş değişiklik varsa panel bunu gösterir.
6. Scripti denemek için araç çubuğundaki **Scripti çalıştır (main fonksiyonu)** (`Icons.PLAY`) düğmesine bas. Panel önce kaydeder, sonra sunucuya `/mp script exec <oyuncu-uuid> <script-id>` gönderir. Sunucu scripti `main` fonksiyonuyla çalıştırır.
