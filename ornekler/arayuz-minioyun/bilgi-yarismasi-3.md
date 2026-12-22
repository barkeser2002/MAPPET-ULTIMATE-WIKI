# Örnek: Bilgi yarışması

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](bilgi-yarismasi-2.md) · [sonraki](bilgi-yarismasi-4.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    var hepsi = [], i;

    for (i = 0; i < SORU.length; i++) hepsi.push(i);

    var s = { sorular: karistir(hepsi).slice(0, SORU_SAYISI), no: -1, puan: 0, dogru: 0, sira: [], bas: 0, bekle: true, jeton: "" };
    var ui = mappet.createUI(c, "handler").background().paused(false);      // tek oyunculuda sayaçlar durmasın

    ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5).rect(0, 0, W, H, 0xf0171b24);
    yer(ui.label("").id("ust").color(0xaab2c4), 12, 10, W - 24, 12);
    yer(ui.graphics().id("sure"), 12, 24, W - 24, 4);
    yer(ui.text("").id("soru"), 12, 36, W - 24, 30);

    for (i = 0; i < 4; i++) yer(ui.button("").id("c_" + i), 12, 70 + i * 23, W - 24, 20);

    p.openUI(ui);
    sonraki(c, String(p.getName()), s);
}

function baglam(c, ad)
{
    var p = c.getServer().getPlayer(ad), ctx = p ? p.getUIContext() : null;

    return ctx && !ctx.isClosed() && ctx.get("soru") ? ctx : null;
}

function sonraki(c, ad, s)
{
    var ctx = baglam(c, ad);

    if (!ctx) return;

    s.no++;

    if (s.no >= s.sorular.length) { bitir(c, ad, ctx, s); return; }

    var q = SORU[s.sorular[s.no]];

    s.sira = karistir([1, 2, 3, 4]);
    s.bas = Date.now();
    s.bekle = false;
    s.jeton = String(Math.random());
    yaz(ad, s);
    ctx.get("soru").label("§l" + q[0]);

    for (var i = 0; i < 4; i++) ctx.get("c_" + i).label(q[s.sira[i]]).background(0x2b3344);

    sayac(c, ad, s.jeton);
}
```
