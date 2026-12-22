# eldrixkilik.js — analiz

[← eldrixkilik.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Soldaki listeden bir oyuncu seçilince morph'u panelde döner halde gösterilir. Butonlarla o görünüme geçilir ya da kendi görünümüne dönülür.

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
