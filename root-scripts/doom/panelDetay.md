# doom.js — panelDetay() (satır 3508)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function panelDetay(g, r)
{
    if (!g) return;

    var W = PANEL.W;
    var y = YET[sinirla(r.secili, 0, YET.length - 1)];
    var tip = y.surekli ? " \u00a78| \u00a7esurekli" : (y.acKapa ? " \u00a78| \u00a7eac / kapa" : "");
    var kisaTur = y.tur === "T" ? "Tech" : (y.tur === "M" ? "Magic" : "Tech + Magic");
    var satir = sar(y.bilgi, W - 32);

    g.removeAll();
    g.rect(10, 174, W - 20, 46, 0xff0a1c13);
    g.rect(10, 174, 2, 46, 0xff2bff88);
    g.text(turRenk(y.tur) + "\u00a7l" + y.ad, 17, 178, 0xffffff);
    g.text("\u00a78fonksiyon: \u00a7f" + y.fn, W - 15, 178, 0xffffff, 1, 0);
    g.text(turRenk(y.tur) + y.bedel + " " + kisaTur + " \u00a78| \u00a77bekleme " + sureYaz(y.bekleme) + tip, 17, 189, 0xffffff);

    for (var i = 0; i < satir.length && i < 2; i++) g.text("\u00a77" + satir[i], 17, 200 + i * 10, 0xffffff);
}
```
