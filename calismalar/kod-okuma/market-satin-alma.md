# Kod okuma K3: Marketten satın alma (codemanmarket.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](market-satin-alma-2.md)

**Düzey:** orta · **Süre:** 35 dk · **Script:** [codemanmarket.js](../../root-scripts/codemanmarket/index.md) (365 satır) · **Önce oku:** [eşyayla ödeme](../../rehberler/envanter/esyayla-odeme.md), [mağaza vitrini](../../rehberler/sistemler/magaza-vitrini.md)

Bütün dosyayı okumana gerek yok. Şu fonksiyonlara odaklan: `veriOku`, `slotNormalize`, `imza`, `zumrutSay`, `zumrutDus`, `yerVar` ve `marketHandler` içindeki `km_al` dalı.

## Sorular

1. Satın alma dalında kaç denetim var ve hangi sırayla? Para hangi adımda düşüyor, eşya hangi adımda veriliyor?
2. `yerVar` denetimi paradan önce yapılıyor. Sırası değişseydi ne olurdu?
3. `imza(s) !== GORULEN[oyuncu]` denetimi hangi durumu yakalıyor? Bu durum nasıl oluşur?
4. `slotNormalize` ne yapıyor? Kayıt zaten bu scriptin yazdığı JSON iken neden her okumada çalışıyor?
5. Para ve yer sayılırken hangi envanter yuvaları geziliyor, hangileri bilerek dışarıda bırakılmış?
6. `SECIM`, `DURUM`, `GORULEN` en üstte tanımlı nesneler. [H6](../hata-avi/ortak-degisken.md) bunun tehlikeli olduğunu söylüyordu; burada neden sorun değil?
7. Stok azaltıldıktan sonra `veriKaydet` çağrılıyor. İki oyuncu son ürüne aynı anda basarsa ikisi de alabilir mi?
