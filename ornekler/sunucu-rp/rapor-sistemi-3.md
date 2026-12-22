# Örnek: Rapor sistemi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](rapor-sistemi-2.md) · [sonraki](rapor-sistemi-4.md)

## Kod (devam)

```javascript
function menuAc(c, p, not)
{
    var l = oku(c), ui = mappet.createUI(c, "handler").background();
    var satirlar = l.map(function (r) { return r.kim + " (" + r.eden + ")"; });

    mappet.set("rapor.sira." + p.getUniqueId(), l.map(function (r) { return r.no; }));

    ui.label("§6§lRAPORLAR §7" + l.length).rx(0.5, -150).ry(0.5, -100).wh(200, 14);
    ui.stringList(satirlar).id("liste").background().rx(0.5, -150).ry(0.5, -82).wh(140, 150);
    ui.text(not).id("ayrinti").rx(0.5, 0).ry(0.5, -82).wh(150, 90);
    ui.button("Olay yerine git").id("git").rx(0.5, 0).ry(0.5, 24).wh(150, 20);
    ui.button("§aÇözüldü, sil").id("kapat").rx(0.5, 0).ry(0.5, 48).wh(150, 20);

    p.openUI(ui, true);
}
```
