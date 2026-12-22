# Örnek: Köstebek

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](kostebek.md) · [sonraki](kostebek-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ui = mappet.createUI(c, "handler").background().paused(false), boy = N * KARE + 16;    // paused: tek oyunculuda sayaç durmasın

    ui.graphics().rxy(0.5, 0.5).wh(boy, boy + 46).anchor(0.5).rect(0, 0, boy, boy + 46, 0xf02a2118);
    ui.label("Başlamak için düğmeye bas").id("bilgi").rx(0.5, -boy / 2).ry(0.5, -boy / 2 - 16).wh(boy, 14).labelAnchor(0.5, 0.5);

    for (var i = 0; i < N * N; i++)
    {
        ui.button("").id("d_" + i).rx(0.5, -boy / 2 + 9 + (i % N) * KARE).ry(0.5, -boy / 2 + 4 + Math.floor(i / N) * KARE)
            .wh(KARE - 2, KARE - 2).background(0x4a3626);
    }

    ui.button("Başla").id("basla").rx(0.5, -boy / 2 + 8).ry(0.5, boy / 2 - 1).wh(boy - 16, 16).background(0x2f8f5b);
    p.openUI(ui);
    yaz(String(p.getName()), { jeton: "", puan: 0, yer: -1, altin: false, bitis: 0 });
}
```
