# Rehber: Eşyayla ödeme ve satın alma

[← Eşya ve envanter](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](esyayla-odeme-2.md)

Marketlerde para birimi iki türlü tutulur: sayı olarak state'te ya da envanterdeki bir eşya olarak (zümrüt, elmas). Eşya para biriminin üstünlüğü oyuncuların onu elden ele verebilmesidir; bedeli her işlemde envanteri saymaktır.

Satın alma işleminin güvenli sırası ([`codemanmarket.js`](../../root-scripts/codemanmarket/index.md)):

```javascript
function satinAl(c, p, urun)
{
    if (!urun.dolu) return "Bu yuva boş.";
    if (urun.stok <= 0) return "Stok tükendi.";
    if (say(p, PARA_ID) < urun.fiyat) return "Yetersiz bakiye. Gereken: " + urun.fiyat;

    var esya = urunEsyasi(urun);

    if (!esya) return "Ürün oluşturulamadı.";
    if (!yerVar(p, esya)) return "Envanterinde yer yok.";
    if (!dus(p, PARA_ID, urun.fiyat)) return "Ödeme alınamadı.";

    p.giveItem(esya, false, true);
    urun.stok = urun.stok - 1;
    kaydet(c);

    return null;        // başarılı
}
```

`say`, `dus` ve `yerVar` işlevleri [envanter okuma](envanter-okuma.md) sayfasında. Sıranın mantığı:

1. Önce bütün kontroller, hiçbir şey değiştirmeden.
2. Eşya ödeme alınmadan önce üretilir; üretilemiyorsa para gitmez.
3. Ödeme alınır, hemen ardından eşya verilir. Arada hata çıkabilecek başka iş olmamalı.
4. En son stok düşer ve kayıt yazılır.

İşlev hata metni ya da `null` döndürür; çağıran taraf metni menüde gösterir. Böylece her başarısızlık nedeni oyuncuya açıkça söylenir.

Ürün eşyası kayıtlı metinden üretilir, yoksa kimlikten:
