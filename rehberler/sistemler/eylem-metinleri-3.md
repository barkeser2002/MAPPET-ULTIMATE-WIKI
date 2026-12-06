# Rehber: Eylem metinleri: girdiyi yönlendirme

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](eylem-metinleri-2.md)

Geri dönüşü olmayan her işlemde (silme, satın alma, sıfırlama) onay kutusu kullan.

Değişikliği sonradan fark etme: dağıtıcı eylemden önce durumun kısa bir özetini alır, sonra karşılaştırır; uygulama ya da üst katman değiştiyse ilgili katmanları kendisi işaretler. Böylece her eylem işlevinin bunu ayrıca hatırlaması gerekmez.

```javascript
var once = st.ovl + "|" + st.app;

eylemUygulaIc(c, p, st, veri, eylem, ctx);

if (once !== st.ovl + "|" + st.app) kat(ctx, "ovl", "ust");
```

Dikkat edilecekler:

- Değerde iki nokta üst üste kullanma ya da yalnızca ilk iki noktadan böl (yukarıdaki gibi `indexOf` ile).
- Değer oyuncudan gelen metin olmamalı; kimlik ya da sıra numarası olsun. Metni durumdan ya da veriden kimliğiyle bul.
- Eylem adlarını sabit bir öneke bağla ve iki modülün öneki birbirinin başlangıcı olmasın (`posta` ve `postaci` çakışır).

Kaynak scriptler: [`codemanbilgisayar.js`](../../root-scripts/codemanbilgisayar/index.md), [`test.js`](../../root-scripts/test/index.md), `athenarpmerkezi.js`, `athenarpmerkezi2.js`
