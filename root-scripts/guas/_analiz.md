# guas.js — analiz

[← guas.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Güçler `GUC_UYGULAMA` dizisinde tanımlıdır: çoğunun tekrarlanan ve bitiş, bir kısmının da başlama fonksiyonu vardır. Enerji Patlaması her tıklamada bir kez çalışır; ötekiler ikinci tıklamada kapanır ve aynı anda yalnızca biri açık kalır. `civardakiler()` seçiciyi `getWorld().getEntities` ile arar; API'de seçicili arama sunucudadır (`getServer().getEntities`), lazer ve nefes gibi yakındakileri arayan güçler için bu satırı düzeltin.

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
