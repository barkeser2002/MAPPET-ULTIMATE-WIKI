# Örnek: Sudoku

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](sudoku.md) · [sonraki](sudoku-3.md)

## Kod (devam)

```javascript
function yer(b, x, y, w, h) { return b.rx(0.5, x - W / 2).ry(0.5, y - H / 2).wh(w, h); }

function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var s = oku(p), i;

    if (!s || s.bitti) s = yeniOyun();

    s.bas = Date.now();                      // süre, menü açıkken işler

    var ui = mappet.createUI(c, "handler").background();

    ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5).rect(0, 0, W, H, 0xf0171b24);
    yer(ui.graphics().id("tahta"), 8, 8, T, T);
    yer(ui.click().id("tikla"), 8, 8, T, T);             // tahtanın üstünde görünmez tıklama alanı

    for (i = 0; i < 9; i++) yer(ui.button(String(i + 1)).id("n_" + (i + 1)).background(0x2b3344), T + 14 + (i % 3) * 19, 8 + Math.floor(i / 3) * 21, 17, 19);

    yer(ui.button("Sil").id("n_0").background(0x5a2b2b), T + 14, 72, 55, 17);
    yer(ui.label("").id("bilgi"), T + 14, 96, 58, 12);
    yer(ui.label("").id("durum"), T + 14, 110, 58, 12);
    yer(ui.button("Yeni").id("yeni").background(0x3a4252), T + 14, T - 9, 55, 17);

    for (i = 1; i <= 9; i++) ui.getCurrent().keybind(i + 1, "n_" + i, String(i));             // üst sıradaki 1-9
    ui.getCurrent().keybind(14, "n_0", "Sil").keybind(211, "n_0", "Sil");
    p.openUI(ui);
    yaz(p, s);
    ciz(p.getUIContext(), s);
    p.getUIContext().sendToPlayer();
}

function karistir(d)
{
    for (var i = d.length - 1; i > 0; i--)
    {
        var k = Math.floor(Math.random() * (i + 1)), t = d[i];

        d[i] = d[k];
        d[k] = t;
    }

    return d;
}
```
