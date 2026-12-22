# Örnek: Kelime bul

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](kelime-bul-2.md) · [sonraki](kelime-bul-4.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    var s = oku(p), i, k;

    if (!s || (GUNLUK ? s.gun !== gun() : s.bitti))
    {
        var no = GUNLUK ? (gun() * 7) % KELIME.length : Math.floor(Math.random() * KELIME.length);

        s = { kelime: KELIME[no], satir: [], yazilan: "", bitti: false, gun: gun() };
        yaz(p, s);
    }

    var ui = mappet.createUI(c, "handler").background();

    ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5).rect(0, 0, W, H, 0xf0171b24);
    yer(ui.graphics().id("tahta"), Math.floor((W - BOY * 21) / 2), 8, BOY * 21, HAK * 21);
    yer(ui.label("").id("durum").labelAnchor(0.5, 0.5), 0, 136, W, 12);

    for (i = 0; i < SATIR.length; i++)
    {
        var bas = (W - SATIR[i].length * 22) / 2;

        for (k = 0; k < SATIR[i].length; k++) yer(ui.button(SATIR[i].charAt(k)).id("h_" + SATIR[i].charAt(k)), bas + k * 22, 152 + i * 21, 20, 19);
    }

    yer(ui.button("Sil").id("sil").background(0x5a2b2b), 6, 194, 34, 19);
    yer(ui.button("Dene").id("dene").background(0x2f6fde), W - 40, 194, 34, 19);
    ui.getCurrent().keybind(28, "dene", "Dene").keybind(14, "sil", "Sil");       // Enter ve geri silme
    p.openUI(ui);
    ciz(p.getUIContext(), s);
    p.getUIContext().sendToPlayer();
}
```
