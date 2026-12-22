# eldrixkilik.js — analiz

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Sağdaki listeden bir oyuncu seçilince morph'u solda döner halde gösterilir. Morph Değiştir butonuyla o görünüme geçilir; kendi görünümüne dönmek için buton yoktur.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [handleMenuEvent()](handleMenuEvent.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.
- [startRotationLoop()](startRotationLoop.md): önizlemeyi döndüren zamanlayıcı.

## Dikkat
- Önizleme `java.util.Timer` ile döner; sunucunuzda Java sınıfları kapalıysa menü açılır ama dönmez.
- `for each` kullandığı için yalnızca Nashorn'da çalışır.

## İlgili rehberler
- [Java Timer ile gerçek zamanlı döngü](../../rehberler/zamanlama/java-timer.md)
- [Morph oluşturma ve uygulama](../../rehberler/morph/morph-olusturma.md)
- [Başkasının morph'una dönüşme](../../rehberler/morph/baskasinin-morphu.md)
