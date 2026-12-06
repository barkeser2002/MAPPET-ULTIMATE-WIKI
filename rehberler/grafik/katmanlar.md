# Rehber: Çizim katmanları

[← Grafik katmanları ve tuşlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](katmanlar-2.md)

`ui.graphics()` içine dikdörtgen, renk geçişi, yazı ve resim çizilen boş bir tuvaldir. Tek tuval yerine üst üste birkaç tuval kullanmak, her değişiklikte bütün paneli yeniden göndermekten kurtarır.

```javascript
var PW = 225, PH = 300;

function layer(ui, id)
{
    return ui.graphics().id(id).rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);
}

function render(c, p, s)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.paused(false);

    drawBg(layer(ui, "bg"));          // bir kez çizilir
    drawTiles(layer(ui, "tiles"), s); // her hamlede
    drawFx(layer(ui, "fx"), s);       // kısa süreli vurgu
    drawHud(layer(ui, "hud"), s);     // skor yazıları
    drawOvl(layer(ui, "ovl"), s);     // menü ve bitiş ekranı

    p.openUI(ui);
}
```

Her katman aynı konum ve boyuttadır; eklenme sırası çizim sırasıdır. Güncellerken yalnızca değişen katmanı silip yeniden çizersin:

```javascript
function drawFx(g, s)
{
    g.removeAll();

    if (s.nw >= 0) outline(g, s.nw, 0x80d8ff, 0xc0);
}

// handler içinde
drawTiles(ctx.get("tiles"), s);
drawFx(ctx.get("fx"), s);
```

Katmanları ayırma ölçütü değişme sıklığıdır:

- Hiç değişmeyen: arka plan, çerçeve, sabit başlık.
- Olay olunca değişen: tahta, liste, skor.
- Sürekli değişen: düşen parça, top, imleç. `Tetris.js` bunu `dyn` adlı katmanda tutar.
- Geçici: vurgu, parlama. Birkaç tick sonra temizlenir.

Çizim fonksiyonları katmanı argüman alır (`drawTiles(g, s)`). Böylece aynı fonksiyon hem ilk kurulumda `layer(ui, ...)` ile hem güncellemede `ctx.get(...)` ile çalışır.

Zamanlanmış fonksiyonda katman güncellediysen `ctx.sendToPlayer()` çağırmayı unutma, bkz. [canlı güncelleme](../arayuz/canli-guncelleme.md).
