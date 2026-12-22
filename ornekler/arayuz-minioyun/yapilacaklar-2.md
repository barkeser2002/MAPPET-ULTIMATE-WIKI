# Örnek: Yapılacaklar listesi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](yapilacaklar.md) · [sonraki](yapilacaklar-3.md)

## Kod (devam)

```javascript
function satirlar(liste)
{
    var s = [];

    for (var i = 0; i < liste.length; i++) s.push((liste[i].bitti ? "§a[x] §8" : "§7[ ] §f") + liste[i].yazi);

    return s.length > 0 ? s : ["§8(liste boş)"];
}

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5);
    var sol = -W / 2, ust = -H / 2;

    g.rect(0, 0, W, H, 0xf01d232b);
    g.rect(0, 0, W, 22, 0xff2b3440);
    g.text("§lYAPILACAKLAR", 10, 7, 0xffffffff);
    g.rect(8, 28, W - 16, 148 - 2, 0xff141920);

    var liste = ui.stringList(satirlar(oku(p)), 0).id("liste");

    liste.rx(0.5, sol + 10).ry(0.5, ust + 30).wh(W - 20, 142);
    liste.context("edit", "bitti", "Bitti / geri al");
    liste.context("move_up", "yukari", "Yukarı taşı");
    liste.context("remove", "sil", "Sil", 0xff3333);

    ui.textbox("", UZUNLUK).id("yeni").rx(0.5, sol + 8).ry(0.5, ust + 180).wh(116, 18);
    dugme(ui, "ekle", "Ekle", sol + 128, ust + 180, 34, 0x2e7d32);
    dugme(ui, "bitti", "Bitti", sol + 165, ust + 180, 34, 0x37474f);
    dugme(ui, "sil", "Sil", sol + 202, ust + 180, 24, 0x8e2c2c);
    dugme(ui, "yukari", "Üst", sol + 229, ust + 180, 24, 0x37474f);

    p.openUI(ui, true);
}

function dugme(ui, id, yazi, x, y, w, renk)
{
    ui.button(yazi).id(id).rx(0.5, x).ry(0.5, y).wh(w, 18).background(renk);
}
```
