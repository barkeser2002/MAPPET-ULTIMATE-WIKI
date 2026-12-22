# Ortak kalıplar

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ortak-kaliplar-2.md)

Örneklerin çoğunda aynı küçük parçalar geçer. Kendi menünü yazarken bunları kopyalayabilirsin.

## Paneli ortala, içini piksel say

`rx(0.5, sayı)` ekranın ortasından ölçer. `yer` fonksiyonu bunu panelin sol üst köşesine çevirir; her pencere boyutunda ortada kalır.

```javascript
var W = 260, H = 160;        // panelin boyutu; 400x230 küçük ekranlara da sığar

function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }

function main(c)
{
    var p = c.getPlayer();
    var ui = mappet.createUI(c, "handler").background();

    ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5).rect(0, 0, W, H, 0xf0171b24);
    yer(ui.button("Kapat").id("kapat"), 12, H - 28, 80, 18);
    p.openUI(ui);
}
```

`W` ve `H` çift sayı olsun: `rx` ve `ry` tam sayı ister, tek sayının yarısı küsurlu çıkar.

## Oyuncu başına durum

Üst seviye değişkenler bütün oyuncularda ortaktır. Oyunun durumu bu yüzden oyuncu adıyla saklanır.

```javascript
function oku(ad)
{
    var ham = mappet.get("oyunum." + ad);        // sunucu kapanınca silinir

    return ham ? JSON.parse(String(ham)) : null;
}

function yaz(ad, s) { mappet.set("oyunum." + ad, JSON.stringify(s)); }
```

Kalıcı olsun istiyorsan `mappet` yerine oyuncunun `getStates()` kaydını kullan: [Sudoku](sudoku.md) böyle yapar.
