# Örnek: Yılan

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](yilan.md) · [sonraki](yilan-3.md)

## Kod (devam)

```javascript
function yaz(ad, s) { mappet.set("yilan." + ad, JSON.stringify(s)); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var W = EN * KARE, H = BOY * KARE, ad = String(p.getName());
    var ui = mappet.createUI(c, "handler").background().paused(false);      // tek oyunculuda sayaçlar durmasın

    ui.graphics().rxy(0.5, 0.5).wh(W + 12, H + 48).anchor(0.5).rect(0, 0, W + 12, H + 48, 0xf0171b24);
    ui.label("").id("bilgi").rx(0.5, -W / 2).ry(0.5, -H / 2 - 18).wh(W, 12);
    ui.graphics().id("tahta").rx(0.5, -W / 2).ry(0.5, -H / 2 - 2).wh(W, H);
    ui.button("Başla").id("basla").rx(0.5, -W / 2).ry(0.5, H / 2 + 4).wh(W, 16).background(0x2f8f5b);

    for (var i = 0; i < TUS.length; i++) ui.getCurrent().keybind(TUS[i][0], TUS[i][1], "Yön");

    p.openUI(ui);

    var s = yeniOyun();

    yaz(ad, s);
    ciz(p.getUIContext(), s, p.getStates().getNumber("yilan_rekor"));
    p.getUIContext().sendToPlayer();
}

function yeniOyun()
{
    var y = Math.floor(BOY / 2), s = { g: [[6, y], [5, y], [4, y]], yon: "sag", sira: [], yem: null, jeton: "", puan: 0 };

    s.yem = yemKoy(s.g);

    return s;
}

// Yem boş bir kareye konur; tahta doluysa null döner
function yemKoy(g)
{
    var dolu = {}, bos = [], i;

    for (i = 0; i < g.length; i++) dolu[g[i][0] + "," + g[i][1]] = true;

    for (i = 0; i < EN * BOY; i++)
    {
        var x = i % EN, y = Math.floor(i / EN);

        if (!dolu[x + "," + y]) bos.push([x, y]);
    }

    return bos.length === 0 ? null : bos[Math.floor(Math.random() * bos.length)];
}
```
