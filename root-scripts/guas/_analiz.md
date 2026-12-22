# guas.js — analiz

[← guas.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Güçler `GUC_UYGULAMA` dizisinde tanımlıdır: her birinin başlama, tekrarlanan ve bitiş fonksiyonu vardır. Tek vuruşluk güçler her tıklamada bir kez çalışır.

## Giriş noktaları
- [main()](main.md): menüyü açar.
- [supermenHandler()](supermenHandler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Dikkat
- Yeni güç eklemek için `GUCLER` ve `GUC_UYGULAMA` dizilerine aynı sırada birer öğe ekleyin.
- Yalnızca `CONFIG.oyuncu` değerindeki oyuncu kullanabilir.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Bölge tablosu: tek tıklama alanıyla bütün panel](../../rehberler/sistemler/bolge-tablosu.md)
- [Hız, uçuş ve oyun modu](../../rehberler/hareket/hiz-ve-ucus.md)
- [Panel çizimi: gölge, çerçeve, başlık](../../rehberler/grafik/panel-cizimi.md)
- [Döngü kurma: kendini yeniden zamanlama](../../rehberler/zamanlama/dongu-kurma.md)
