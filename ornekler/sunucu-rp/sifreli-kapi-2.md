# Örnek: Şifreli kapı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](sifreli-kapi.md) · [sonraki](sifreli-kapi-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var anahtar = Number(c.getValue("x")) + "," + Number(c.getValue("y")) + "," + Number(c.getValue("z"));

    if (!KAPILAR[anahtar]) { p.send("§7Bu tuş takımı bağlı değil: " + anahtar); return; }

    mappet.set("sifre." + p.getUniqueId(), anahtar + "|");     // hangi kapı | girilen rakamlar
    ekranAc(c, p, "§7Şifreyi gir");
}

function ekranAc(c, p, not)
{
    var ui = mappet.createUI(c, "handler").background(), tuslar = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "C", "0", "OK"];

    ui.label(not).id("not").rx(0.5, -50).ry(0.5, -84).wh(100, 14);
    ui.label("§f----").id("ekran").background(0xaa000000).rx(0.5, -50).ry(0.5, -66).wh(100, 18).labelAnchor(0.5, 0.5);

    for (var i = 0; i < tuslar.length; i++)
    {
        ui.button(tuslar[i]).id("t_" + tuslar[i]).rx(0.5, -50 + (i % 3) * 34).ry(0.5, -42 + Math.floor(i / 3) * 24).wh(32, 20);
    }

    p.openUI(ui);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var tus = String(ctx.getLast() || "").replace("t_", ""), kayit = String(mappet.get("sifre." + p.getUniqueId()) || "").split("|");

    if (!KAPILAR[kayit[0]] || !/^(\d|C|OK)$/.test(tus)) return;

    var girilen = kayit[1];

    if (tus === "OK") { dene(c, p, ctx, kayit[0], girilen); return; }

    girilen = tus === "C" ? "" : (girilen + tus).slice(0, 8);
    mappet.set("sifre." + p.getUniqueId(), kayit[0] + "|" + girilen);
    ctx.get("ekran").label("§f" + (girilen.replace(/./g, "*") || "----"));      // ekranda rakam yerine yıldız
    p.playStaticSound("minecraft:ui.button.click", 0.4, 1.4);
}
```
