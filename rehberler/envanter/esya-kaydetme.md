# Rehber: Eşya kaydetme ve geri yükleme

[← Eşya ve envanter](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](esya-kaydetme-2.md)

Eşya, bütün verisiyle (ad, büyü, dayanıklılık) tek bir metne çevrilip saklanabilir:

```javascript
function metne(esya)
{
    return (esya && !esya.isEmpty()) ? String(esya.serialize().stringify()) : "";
}

function esyaya(metin)
{
    if (!metin) return mappet.createItem("minecraft:air");

    var e = mappet.createItemNBT(metin);

    return (e === null || e === undefined) ? mappet.createItem("minecraft:air") : e;
}
```

Bu metin state'e, JSON listesine ya da ayar dosyasına yazılabilir. Market scriptleri satılan ürünü böyle saklar: yönetici eline aldığı eşyayı "ürün yap" düğmesiyle kaydeder, satın alan kişiye metinden üretilmiş kopyası verilir.

Parmak izi: iki eşyanın tam olarak aynı olup olmadığını anlamanın yolu metinlerini karşılaştırmaktır ([`yedekenvanterwhitegoku.js`](../../root-scripts/yedekenvanterwhitegoku/index.md)).

```javascript
function parmakIzi(esya)
{
    return metne(esya);
}

function ayniTur(a, b)          // adet dışında her şeyi aynı mı
{
    var x = a.copy(), y = b.copy();

    x.setCount(1); y.setCount(1);

    return parmakIzi(x) === parmakIzi(y);
}
```

Script bunu iki yerde kullanır: yığınları birleştirirken (yalnızca aynı tür birleşir) ve işlem güvenliğinde. Oyuncu bir eşyayı seçtiğinde parmak izi saklanır; taşıma anında yuvadaki eşyanın izi hâlâ aynıysa işlem yapılır, değilse iptal edilir. Böylece menü açıkken envanter değişse bile yanlış eşya taşınmaz.

Tüm envanteri yedekleme:
