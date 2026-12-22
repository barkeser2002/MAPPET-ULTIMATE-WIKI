# Script UI: bildirim (notify) ve kaydırma (scrollTo / scrollToEnd)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](ui-bildirim-kaydirma-3.md) · [sonraki](ui-bildirim-kaydirma-5.md)

| Sabit (`UIToastQueue`) | Değer | Anlamı |
|---|---|---|
| `DEFAULT_DURATION` | 3000 ms | Süre verilmezse ya da `0` / negatifse |
| `MIN_DURATION` / `MAX_DURATION` | 500 / 30000 ms | Süre sıkıştırma aralığı |
| `MAX_LENGTH` | 256 karakter | Bir mesajın en fazla uzunluğu |
| `MAX_VISIBLE` | 4 | Aynı anda ekranda en fazla mesaj; yeni gelen eski olanı iter |
| `MAX_LINES` | 6 satır | Bir mesajda çizilen en fazla sarılmış satır |
| `FADE_IN` / `FADE_OUT` | 150 / 300 ms | Giriş ve çıkış solması |
| `TEXT_WIDTH` (`GuiUIToastOverlay`) | 180 px | Metin genişliği |

Kaydırma hedefi tek bir `int` olarak (`ScrollTo` anahtarıyla) istemciye gider: piksel (kolon), indeks (liste) veya `Integer.MAX_VALUE` (sona).

## Arayüz nasıl çalışır

**Bildirim:**
- Sunucu `PacketUINotify` paketini yollar (metin, renk veya `null`, süre). İstemci `ClientHandlerUINotify` ile açık ekranın `GuiUserInterface` olup olmadığına bakar; değilse paket düşer.
- `GuiUserInterface` içindeki `GuiUIToastOverlay` ekranı kaplar ama yalnızca sağ üst köşede çizer: koyu kutu, solda renkli şerit, beyaz metin. Hiçbir tıklamayı almaz, altındaki arayüz eskisi gibi çalışır.
- Yeni mesaj listeye en sona eklenir ve çizimde yukarıdan aşağıya dizilir; her mesaj solarak girer ve sona doğru soluk çıkar.

**Kaydırma:**
- Kolon (`GuiUIScrollElement`) ve liste (`GuiUIStringListElement`) hedefi hemen uygulamaz; `scrollLater` ile bekletir. İstemci gelen değişikliklerin hepsini işledikten sonra ekranı kendiliğinden yeniden yerleştirir (`resize`) ve hedef o anda uygulanır, çünkü içerik boyutu o zaman bilinir.
- Liste için indeks, `scroll.scrollItemSize` ile piksele çevrilir (`UIScrollTarget.item`).
