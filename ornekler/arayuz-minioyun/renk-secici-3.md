# Örnek: Renk seçici

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](renk-secici-2.md) · [sonraki](renk-secici-4.md)

## Kod (devam)

```javascript
function goster(ctx, k)
{
    var g = ctx.get("onizleme");
    var argb = ((k[3] << 24) | (k[0] << 16) | (k[1] << 8) | k[2]) >>> 0;    // >>> 0: eksi sayı çıkmasın

    g.removeAll();

    for (var i = 0; i < 24; i++)             // damalı zemin saydamlığı gösterir
    {
        var sutun = i % 6, satir = Math.floor(i / 6);

        g.rect(sutun * 14, satir * 19, sutun === 5 ? 12 : 14, 19, (sutun + satir) % 2 === 0 ? 0xff9a9a9a : 0xff6a6a6a);
    }

    g.rect(0, 0, 82, 76, argb);
    ctx.get("kod").label("0x" + onalti(argb, 8) + "  §8|§r  #" + onalti(argb & 0xffffff, 6));
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || ""), data = ctx.getData(), k = [], i;

    if (son === "kapat") { p.closeUI(); return; }

    if (son.indexOf("h_") === 0)             // hazır renk: üç kaydırıcıya da yaz
    {
        var rgb = HAZIR[Number(son.substring(2))];
        var parca = [(rgb >> 16) & 255, (rgb >> 8) & 255, rgb & 255];

        for (i = 0; i < 3; i++)
        {
            ctx.get(KANAL[i]).value(parca[i]);
            data.setInt(KANAL[i], parca[i]); // sunucudaki kopyayı da değiştir
        }
    }

    for (i = 0; i < 4; i++) k.push(data.getInt(KANAL[i]));

    goster(ctx, k);

    if (son === "yaz")
    {
        var alt = onalti(((k[0] << 16) | (k[1] << 8) | k[2]) >>> 0, 6);

        p.send("§7Grafik (ARGB): §f0x" + onalti(k[3], 2) + alt + " §7| Düğme (RGB): §f0x" + alt + " §7| Athena: §f#" + alt);
    }
}
```
