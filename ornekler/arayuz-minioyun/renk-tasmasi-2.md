# Örnek: Renk taşması

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](renk-tasmasi.md) · [sonraki](renk-tasmasi-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var s = { t: [], hamle: 0, bitti: false }, i;

    for (i = 0; i < N * N; i++) s.t.push(Math.floor(Math.random() * RENK.length));

    var ui = mappet.createUI(c, "handler").background();

    ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5).rect(0, 0, W, H, 0xf0171b24);
    yer(ui.label("").id("bilgi").labelAnchor(0.5, 0.5), 12, 8, W - 24, 12);
    yer(ui.graphics().id("tahta"), 12, 24, N * KARE, N * KARE);

    for (i = 0; i < RENK.length; i++) yer(ui.button("").id("r_" + i).background(RENK[i]), 12 + i * 26, N * KARE + 30, 24, 20);

    yer(ui.button("Yeni oyun").id("yeni").background(0x3a4252), 12, H - 22, W - 24, 14);
    p.openUI(ui);
    yaz(String(p.getName()), s);
    ciz(p.getUIContext(), s);
    p.getUIContext().sendToPlayer();
}

function ciz(ctx, s)
{
    var g = ctx.get("tahta");

    g.removeAll();

    for (var y = 0; y < N; y++)
    {
        // Yan yana aynı renkler tek dikdörtgen olur: daha az çizim, daha küçük paket
        for (var x = 0; x < N; )
        {
            var son = x, r = s.t[y * N + x];

            while (son < N && s.t[y * N + son] === r) son++;

            g.rect(x * KARE, y * KARE, (son - x) * KARE, KARE, (0xff000000 | RENK[r]) >>> 0);
            x = son;
        }
    }

    ctx.get("bilgi").label("Hamle: " + s.hamle + " / " + HAK);
}
```
