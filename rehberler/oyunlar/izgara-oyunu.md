# Rehber: Izgara oyunu: tahta, hücreler, vurgu

[← Mini oyunlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](izgara-oyunu-2.md)

Kare tahtalı oyunlarda tahta tek boyutlu bir dizidir. 4x4 tahta 16 elemanlıdır; `i` numaralı hücrenin sütunu `i % 4`, satırı `Math.floor(i / 4)` olur.

```javascript
var TS = 44, GP = 5, BX = 12, BY = 70;       // hücre boyutu, boşluk, tahtanın köşesi

function slotX(i) { return BX + GP + (i % 4) * (TS + GP); }
function slotY(i) { return BY + GP + Math.floor(i / 4) * (TS + GP); }

function tahtaCiz(g, s)
{
    g.removeAll();

    for (var i = 0; i < 16; i++)
    {
        if (s.g[i] === 0) continue;

        g.rect(slotX(i), slotY(i), TS, TS, renk(s.g[i]));
    }
}
```

İki boyutlu dizi yerine düz dizi kullanmanın kazancı: kopyalamak (`s.g.slice()`), karşılaştırmak ve JSON'a çevirmek tek satırdır.

Yönden bağımsız satır gezme: dört yöne hareket eden oyunlarda dört ayrı işlev yazmak yerine, verilen yön için hücre numaralarını hareket sırasına göre üreten tek bir işlev yazılır. Kural kodu yalnızca bir kez, "soldan sağa" yazılmış gibi çalışır:

```javascript
// yon: 0 sol, 1 yukarı, 2 sağ, 3 aşağı; n: kaçıncı satır ya da sütun
function hatHucreleri(yon, n)
{
    var idx = [];

    for (var k = 0; k < 4; k++)
    {
        if (yon === 0) idx.push(n * 4 + k);
        else if (yon === 2) idx.push(n * 4 + 3 - k);
        else if (yon === 1) idx.push(k * 4 + n);
        else idx.push((3 - k) * 4 + n);
    }

    return idx;
}
```

Hamle işlevi her hat için bu numaraları alır, o sıradaki değerleri okur, kuralı uygular ve aynı numaralara geri yazar.

Hamle gerçekten bir şey değiştirdi mi: hamleden önce tahtayı kopyala, sonra karşılaştır. Değişmediyse hamle sayılmaz, yeni parça gelmez, ses çalmaz.
