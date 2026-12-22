# Örnek: Onay penceresi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](onay-penceresi.md) · [sonraki](onay-penceresi-3.md)

## Kod (devam)

```javascript
var ISLEMLER = {
    xp: {
        baslik: "XP SIFIRLAMA",
        soru: "Bütün seviyelerin silinecek.",
        evet: function (c, p) { p.setXp(0, 0); p.send("§aSeviyen sıfırlandı."); }
    },
    envanter: {
        baslik: "ENVANTER TEMİZLEME",
        soru: "Envanterindeki her şey silinecek.",
        evet: function (c, p) { p.getInventory().clear(); p.send("§aEnvanterin temizlendi."); }
    }
};

function main(c) { onaySor(c, "xp"); }

function envanter(c) { onaySor(c, "envanter"); }

function konum(b, x, y, w, h)
{
    return b.rx(0.5, Math.round(x - W / 2)).ry(0.5, Math.round(y - H / 2)).wh(w, h);
}

function onaySor(c, islem)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var bilgi = ISLEMLER[islem];
    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics();

    konum(g, 0, 0, W, H);
    g.shadow(0, 0, W, H, 0x88000000, 0x00000000, 10);
    g.rect(0, 0, W, H, 0xf0181a20);
    g.rect(0, 0, W, 2, 0xffe0533d);
    g.text("§l" + bilgi.baslik, W / 2, 14, 0xffffffff, 0.5, 0);
    g.text(bilgi.soru, W / 2, 34, 0xffd0d4dc, 0.5, 0);
    g.text("Emin misin?", W / 2, 48, 0xffe0533d, 0.5, 0);

    konum(ui.button("Evet").id("evet"), 14, 70, 92, 20).background(0xb03a2e);
    konum(ui.button("Vazgeç").id("hayir"), 114, 70, 92, 20).background(0x3a4150);
    ui.getCurrent().keybind(28, "evet", "Onayla");      // Enter; Esc zaten kapatır

    mappet.set("onay." + p.getName(), islem);           // hangi işin sorulduğunu hatırla
    p.openUI(ui);
}
```
