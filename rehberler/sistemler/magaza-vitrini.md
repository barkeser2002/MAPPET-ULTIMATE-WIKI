# Rehber: Mağaza vitrini: ürün listesi, favoriler, talep

[← Büyük sistemler](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](magaza-vitrini-2.md)

Vitrin türü mağazada satış panelin içinde yapılmaz: oyuncu ürünlere bakar, beğendiğini işaretler ve satıcıya haber verir. Ödeme ve teslim oyun içinde konuşularak hallolur. Kalıp, satıcının her an çevrimiçi olmadığı her yerde işe yarar.

Ürünler scriptin başında bir tablodur:

```javascript
var SATICI = "SaticiAdi";            // haber verilecek oyuncu

var URUNLER = [
    { id: "pelerin1", ad: "Gece Pelerini", kat: "aksesuar", aciklama: "Koyu mavi, yıldız işlemeli." },
    { id: "kanat1", ad: "Kuzgun Kanadı", kat: "model", aciklama: "Sırta takılan büyük model." }
];

function urunBul(id)
{
    for (var i = 0; i < URUNLER.length; i++) if (URUNLER[i].id === id) return URUNLER[i];

    return null;
}

function urunListesi(p, sekme)
{
    var fav = favOku(p), sonuc = [];

    for (var i = 0; i < URUNLER.length; i++)
    {
        var u = URUNLER[i];

        if (sekme === "tum" || (sekme === "fav" && fav.indexOf(u.id) >= 0) || u.kat === sekme) sonuc.push(u);
    }

    return sonuc;
}
```

Yeni ürün eklemek tabloya bir satır eklemektir; kimliğin benzersiz olması yeter. Sekmeler "tümü", kategoriler ve "favoriler"den oluşur; soldaki liste seçili sekmenin ürünlerini, sağ taraf seçili ürünün büyük görselini ve açıklamasını gösterir. Ürünün `morf` alanına morph NBT yazılmışsa "3D önizleme" düğmesi çıkar ve görselin yerinde morph gösterilir, bkz. [önizleme](../arayuz/onizleme.md) ve [sekmeli panel](../arayuz/sekmeli-panel.md).

Favoriler oyuncunun state'inde bir kimlik listesidir:
