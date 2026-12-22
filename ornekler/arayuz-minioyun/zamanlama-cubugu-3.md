# Örnek: Zamanlama çubuğu

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](zamanlama-cubugu-2.md) · [sonraki](zamanlama-cubugu-4.md)

## Kod (devam)

```javascript
function basla(c, id)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var o = OYUN[id], ad = String(p.getName());
    var s = { id: id, tur: 0, hak: o.hak, bas: Date.now(), yesil: rastgeleYer(o), jeton: String(Math.random()) };
    var ui = mappet.createUI(c, "handler").background().paused(false);      // tek oyunculuda sayaçlar durmasın

    ui.graphics().rxy(0.5, 0.7).wh(W + 20, 62).anchor(0.5).rect(0, 0, W + 20, 62, 0xf0171b24);
    ui.label("").id("bilgi").rx(0.5, -W / 2).ry(0.7, -25).wh(W, 12).labelAnchor(0.5, 0.5);
    ui.graphics().id("cubuk").rx(0.5, -W / 2).ry(0.7, -9).wh(W, 16);
    ui.button("BAS (boşluk)").id("bas").rx(0.5, -60).ry(0.7, 11).wh(120, 16).background(0x2f6fde);
    ui.getCurrent().keybind(57, "bas", "Bas");       // 57: boşluk tuşu
    p.openUI(ui);
    yaz(ad, s);
    ciz(c, ad, s.jeton);
}

function rastgeleYer(o) { return Math.floor(Math.random() * (100 - o.bolge)); }

// İmlecin yeri (0-100) yalnızca geçen süreden hesaplanır: çizim ve denetim aynı sonucu bulur
function imlec(s, simdi)
{
    var t = ((simdi - s.bas) / OYUN[s.id].sure) % 2;

    return (t < 1 ? t : 2 - t) * 100;
}
```
