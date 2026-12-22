# Örnek: Rehber kitabı

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](rehber-kitabi-2.md) · [sonraki](rehber-kitabi-4.md)

## Kod (devam)

```javascript
function metinBul(baslik)
{
    for (var i = 0; i < SAYFALAR.length; i++)
    {
        if (SAYFALAR[i].baslik === baslik) return "§7" + SAYFALAR[i].metin.join("\n§7");
    }

    return "§8Aramana uyan bir konu bulunamadı.";
}

function main(c)
{
    var p = c.getPlayer();                   // NPC'ye tıklanınca subject NPC'dir, bu yöntem oyuncuyu verir

    if (!p) return;

    var ui = mappet.createUI(c, "handler").background();
    var g = ui.graphics().rxy(0.5, 0.5).wh(W, H).anchor(0.5);
    var sol = -W / 2, ust = -H / 2;

    g.rect(0, 0, W, H, 0xf0211a14);
    g.rect(0, 0, 124, H, 0xf02d241b);
    g.rect(0, 0, W, 2, 0xffc9a227);
    g.text("§lREHBER", 62, 10, 0xffc9a227, 0.5, 0);

    ui.textbox("", 24).id("ara").updateDelay(200)
        .rx(0.5, sol + 8).ry(0.5, ust + 26).wh(108, 18).tooltip("Konu ya da kelime ara");
    ui.stringList(basliklar(""), 0).id("liste")
        .rx(0.5, sol + 8).ry(0.5, ust + 50).wh(108, H - 60);
    ui.label("§l" + SAYFALAR[0].baslik).id("baslik")
        .rx(0.5, sol + 136).ry(0.5, ust + 10).wh(W - 148, 12).color(0xffffff);
    ui.text(metinBul(SAYFALAR[0].baslik)).id("metin")
        .rx(0.5, sol + 136).ry(0.5, ust + 32).wh(W - 148, H - 44);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");
    var data = ctx.getData();

    if (son === "ara")
    {
        var bulunan = basliklar(data.getString("ara"));

        ctx.get("liste").setValues(bulunan).selected(0);
        goster(ctx, bulunan[0]);
    }
    else if (son === "liste") goster(ctx, String(data.getString("liste")));
}
```
