# Kod okuma K2: Işınlanma menüsü (TP.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](tp-menusu-2.md)

**Düzey:** orta · **Süre:** 30 dk · **Script:** [TP.js](../../scripts/TP/index.md) (195 satır) · **Önce yap:** [B7](../baslangic/ilk-menu.md), [O4](../orta/ev-komutu.md)

Bu script çalışıyor ve sunucuda kullanılıyor. Yine de içinde hiç ses çıkarmayan satırlar, eksik denetimler ve bir tasarım tuzağı var. Okurken "bu satır her durumda doğru mu" diye sor.

## Sorular

1. Geçmiş (son ışınlanılan oyuncular) nasıl saklanıyor? Aynı ada iki kez ışınlanınca liste nasıl davranır?
2. `/BACK` butonu iki kez üst üste basılınca ne olur? Hangi satır bunu sağlıyor?
3. Geri dönüş konumunda eksik olan bilgi ne? Hangi durumda oyuncuyu yanlış yere gönderir?
4. Geçmiş butonuna basınca `data.setString("isim", hist[idx])` çalışıyor. Ekrandaki yazı kutusu değişir mi? "TP OL"a basınca hangi ad kullanılır?
5. Scriptte dört ses çağrısı var. Kaçı gerçekten duyulur? Neden hata vermiyor?
6. `main` ve `tpHandler` fonksiyonlarının ilk satırlarında bu wiki'deki çözümlere göre eksik olan denetimler neler?
7. `findOnlinePlayer` neden `getServer().getPlayer(ad)` kullanmak yerine bütün oyuncuları geziyor?
8. Bileşenler `konum` gibi bir yardımcıyla değil `rxy(0.5, 0.42)` gibi oranlarla yerleştirilmiş. Bu oran neye göre?
