# Diyalog ekranı (GuiInteractionScreen): yazı efekti, tuşlar, yanıtlar

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](diyalog-ekrani-2.md) · [sonraki](diyalog-ekrani-4.md)

## Arayüz nasıl çalışır

Ekran açılışı (`GuiInteractionScreen` kurucusu):
- Yeni görünümdeyse düzen `setupNewLayout`, değilse `setupLayout` ile kurulur.
- Yeni görünümde, en üstte eklenen görünmez bir öğe (tüm ekranı kaplar) tıklama ve Boşluk/Enter/1-9 tuşlarını önce alır. Metin yazılıyorsa `skipTyping()` metni tamamlar ve yanıtları gösterir; yazmıyorsa tıklama ve tuş olaylarını arkadaki öğelere bırakır.

Metin yazımı:
- `GuiTypewriterText` metni ilk kullanımda kelime kaydırarak satırlara böler ve satırları bir kez tutar. Satırlar en az 40 piksel genişlikte sarılır (`MIN_WRAP`).
- `TypewriterText` geçen süreyi (milisaniye) alır ve gösterilecek karakter sayısını hesaplar: `geçen_ms × hız / 1000`. Kare hızı yazı hızını değiştirmez.
- Metin yazılırken kartın altı taşarsa `followTyping()` kaydırmayı aşağı çeker.
- Metin bitince `showContent()` yanıtları, eğer varsa quest ya da üretim masasını gösterir. Bu sırada `ready` false ise yanıtlar gizli kalır ama yerleşim yüksekliği korunur.

Yanıt yüksekliği (`repliesHeight`): içerik yüksekliği, kolonun %45'i ve "metin kartına en az üç satır" sınırının küçüğüdür. İlk yanıt her zaman görünür. Taşan kısım kaydırılır.

Ekran çizimi (`drawNewSurfaces`):
- Metin kartı, yanıt kartı, adın bulunduğu çubuk ve alt ipucu ayrı ayrı çizilir.
- Alt ipucu önceliği (üstteki kazanır): kapatılamama uyarısı (3 sn) > "Metnin tamamını görmek için tıklayın ya da Boşluk tuşuna basın" (yazı sürerken) > "Diyaloğu kapatmak için Esc tuşuna basın..." (yanıt yokken).
