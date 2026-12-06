# Rehber: Panel çizimi: gölge, çerçeve, başlık

[← Grafik katmanları ve tuşlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](panel-cizimi-2.md)

Bir tuvalin üstüne sırayla gölge, zemin, çerçeve ve başlık çizerek pencere görünümü elde edilir.

```javascript
var W = 140, H = 180;

function panelCiz(g, baslik)
{
    var kenar = 0xffe94560;

    g.shadow(0, 0, W, H, 0x88000000, 0x00000000, 10);   // dışa yayılan gölge
    g.gradient(0, 0, W, H, 0xdd1a1a2e, 0xdd16213e);     // zemin

    g.rect(0, 0, W, 2, kenar);                          // üst
    g.rect(0, H - 2, W, 2, kenar);                      // alt
    g.rect(0, 0, 2, H, kenar);                          // sol
    g.rect(W - 2, 0, 2, H, kenar);                      // sağ

    g.text("§l" + baslik, Math.round(W / 2), 9, 0xffffffff, 0.5, 0);
    g.rect(Math.round(W / 2 - 35), 22, 70, 1, kenar);   // başlık altı çizgi
}
```

Çizim yöntemleri ([UIGraphicsComponent](../../api/UIGraphicsComponent/index.md)):

- `rect(x, y, w, h, renk)`: dolu dikdörtgen. Çizgi, 1 ya da 2 piksel kalınlığında dikdörtgendir.
- `gradient(x, y, w, h, renk1, renk2)`: dikey geçiş; sona `true` eklenirse yatay.
- `shadow(x, y, w, h, içRenk, dışRenk, yayılma)`: kenardan dışarı sönen gölge ya da parlama.
- `text(metin, x, y, renk)`: sol üstten yazar. `text(metin, x, y, renk, 0.5, 0)` yatayda ortalar; son iki sayı yatay ve dikey hizadır.
- `text(metin, x, y, w, h, renk, ax, ay)`: kutu içine hizalı yazı.
- `removeAll()`: tuvali temizler.

Koordinatlar tuvalin sol üst köşesine göredir, ekrana göre değil.

Sık kullanılan parçalar:

- Seçili öğe çerçevesi: dört ince `rect`. `2048.js` içindeki `outline` yeni karoyu böyle vurgular.
- Parlayan öğe: asıl dikdörtgenin 1 piksel dışına aynı rengin yarı saydamı.
- Alt gölge: öğenin alt 2 pikseline `C(0x40, 0x000000)`; kabartma etkisi verir.
