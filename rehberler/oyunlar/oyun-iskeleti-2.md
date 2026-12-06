# Rehber: Oyun iskeleti: durum, çizim, girdi

[← Mini oyunlar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](oyun-iskeleti.md) · [sonraki](oyun-iskeleti-3.md)

```javascript
function katman(ui, id) { return ui.graphics().id(id).rxy(0.5, 0.5).wh(PW, PH).anchor(0.5); }

function ciz(c, p, s)
{
    var ui = mappet.createUI(c, "handler").background();

    ui.paused(false);

    arkaPlanCiz(katman(ui, "bg"));
    tahtaCiz(katman(ui, "tiles"), s);
    gostergeCiz(katman(ui, "hud"), s);

    var kok = ui.getCurrent();

    kok.keybind(203, "left", "Sola");      kok.keybind(30, "left", "Sola");       // ok ve A
    kok.keybind(205, "right", "Sağa");     kok.keybind(32, "right", "Sağa");      // ok ve D
    kok.keybind(57, "space", "Başla / devam");
    kok.keybind(19, "restart", "Yeni oyun");

    kaydet(String(p.getName()), s);
    p.openUI(ui);
}
```

Aynı eyleme iki tuş bağlamak (ok tuşu ve harf) oyuncuya seçenek verir; işleyici yalnızca eylem adını görür.

Girdi: işleyici basılan tuşun eylem adını okur, durumu günceller ve yalnızca değişen katmanları yeniden çizer.

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var tus = String(ctx.getHotkey());

    if (tus.length === 0) return;

    var ad = String(p.getName()), s = yukle(ad);

    if (!s) return;

    var oncekiEvre = s.ph;
    var degisti = girdiUygula(p, s, tus);

    kaydet(ad, s);

    if (degisti || s.ph !== oncekiEvre)
    {
        tahtaCiz(ctx.get("tiles"), s);
        gostergeCiz(ctx.get("hud"), s);
    }
}
```

Çizim işlevleri önce katmanı boşaltır (`g.removeAll()`), sonra yeniden doldurur. Arka plan hiç yeniden çizilmez. İşleyiciden çıkınca değişiklikler oyuncuya kendiliğinden gönderilir.
