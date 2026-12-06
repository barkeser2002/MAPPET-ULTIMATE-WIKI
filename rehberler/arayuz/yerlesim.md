# Rehber: Yerleşim: rx, ry, wh, anchor

[← Arayüz (UI)](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](yerlesim-2.md)

Her bileşen aynı konum yöntemlerini taşır ([UIComponent](../../api/UIComponent/index.md)):

- `x(n)`, `y(n)`, `w(n)`, `h(n)`, `xy`, `wh`: piksel.
- `rx(oran, kayma)`, `ry(oran, kayma)`: ekranın oranı artı piksel kayması. `rx(0.5, -60)` ortanın 60 piksel solu.
- `rw(oran)`, `rh(oran)`, `rwh`: ekrana oranla boyut. `rw(1).rh(1)` tam ekran.
- `anchor(ax, ay)`: bileşenin hangi noktasının verilen konuma oturacağı. `anchor(0.5)` merkezden hizalar.
- `labelAnchor(0.5, 0.5)`: etiket içindeki yazının hizası.

Ekran çözünürlüğü ve arayüz ölçeği oyuncuya göre değişir. Güvenli yol, sabit boyutlu bir paneli ortaya koyup her şeyi panelin sol üst köşesine göre yerleştirmektir:

```javascript
var W = 140, H = 180;   // panel boyutu

function konum(comp, x, y, w, h)
{
    comp.rx(0.5, Math.round(x - W / 2))
        .ry(0.5, Math.round(y - H / 2))
        .wh(Math.round(w), Math.round(h));

    return comp;
}

function main(c)
{
    var ui = mappet.createUI(c, "handler").background();
    var g = konum(ui.graphics().id("bg"), 0, 0, W, H);

    g.gradient(0, 0, W, H, 0xdd1a1a2e, 0xdd16213e);

    konum(ui.button("Yat").id("em_0"), 15, 32, 110, 20);
    konum(ui.button("Kalk").id("em_1"), 15, 57, 110, 20);
    konum(ui.icon("close").id("em_kapat"), W - 18, 4, 14, 14);

    c.getSubject().openUI(ui);
}
```

`konum(bileşen, x, y, w, h)` panel içi koordinatı ekran ortasına göre kaymaya çevirir. Panel 480x270 içinde kalırsa otomatik arayüz ölçeğinde 720p ve 1080p ekranlara sığar; [`codemankasilma.js`](../../root-scripts/codemankasilma/index.md) paneli bu yüzden 400x232 tutar.
