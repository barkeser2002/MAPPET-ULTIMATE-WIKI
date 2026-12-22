# Örnek: Dallanan diyalog penceresi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](dallanan-diyalog-3.md) · [sonraki](dallanan-diyalog-5.md)

## Kod (devamı)

```javascript
function ac(c, p, kimlik)
{
    var dugum = DUGUM[kimlik];
    var gorunen = [];

    for (var i = 0; i < dugum.secenek.length; i++)
    {
        if (!dugum.secenek[i].kosul || dugum.secenek[i].kosul(p)) gorunen.push(i);
    }

    var yuk = 90 + gorunen.length * 22;
    var ust = -Math.floor(yuk / 2);
    var sol = -Math.floor(GEN / 2);
    var ui = mappet.createUI(c, "handler").background();

    ui.graphics().rx(0.5, sol).ry(0.5, ust).wh(GEN, yuk).rect(0, 0, GEN, yuk, 0xdd10141a);
    ui.label("§6" + AD).rx(0.5, sol + 10).ry(0.5, ust + 8).wh(GEN - 20, 12);
    ui.text(dugum.metin).rx(0.5, sol + 10).ry(0.5, ust + 24).wh(GEN - 20, 54);

    for (var j = 0; j < gorunen.length; j++)
    {
        ui.button(dugum.secenek[gorunen[j]].yazi).id(kimlik + ":" + gorunen[j])
            .rx(0.5, sol + 10).ry(0.5, ust + 82 + j * 22).wh(GEN - 20, 20);
    }

    mappet.set("dallanan." + p.getName(), kimlik);
    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var parca = String(ctx.getLast() || "").split(":");              // "giris:0" -> düğüm ve seçenek numarası
    var acik = String(mappet.get("dallanan." + p.getName()) || "");

    if (parca.length !== 2 || parca[0] !== acik) return;             // çift tıklama sonraki düğümü seçmesin

    var secim = DUGUM[acik].secenek[parseInt(parca[1], 10)];

    if (!secim || (secim.kosul && !secim.kosul(p))) return;         // eşyayı bu arada bırakmış olabilir

    if (secim.etki) secim.etki(p);

    if (secim.git) ac(c, p, secim.git);
    else p.closeUI();
}

/* Envanter */
```
