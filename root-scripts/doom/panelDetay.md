# doom.js — panelDetay() (satır 5633)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function panelDetay(g, r)
{
    if (!g) return;

    var W = PANEL.W;
    var y = cubukBilgi(CUBUK[sinirla(r.secili, 0, CUBUK.length - 1)]);
    var tip = y.surekli ? " \u00a78| \u00a7esurekli" : (y.acKapa ? " \u00a78| \u00a7eac / kapa" : "");
    var kisaTur = y.tur === "T" ? "Tech" : (y.tur === "M" ? "Magic" : "Tech + Magic");
    var satir = sar(y.bilgi, W - 70);

    g.removeAll();
    g.rect(10, 174, W - 20, 46, 0xff0a1c13);
    g.rect(10, 174, 2, 46, 0xff2bff88);
    g.image(doku("ikon_" + y.id + ".png"), 16, 181, 32, 32, 32, 32);
    g.text(turRenk(y.tur) + "\u00a7l" + y.ad, 54, 178, 0xffffff);
    g.text((y.harf ? "\u00a78tus: \u00a7e" + y.harf + "  " : "") + "\u00a78fonksiyon: \u00a7f" + y.fn, W - 15, 178, 0xffffff, 1, 0);
    g.text(turRenk(y.tur) + y.bedel + " " + kisaTur + " \u00a78| \u00a77bekleme " + sureYaz(y.bekleme) + tip, 54, 189, 0xffffff);

    for (var i = 0; i < satir.length && i < 2; i++) g.text("\u00a77" + satir[i], 54, 200 + i * 10, 0xffffff);
}
```
