# Örnek: Yılan

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](yilan-2.md) · [sonraki](yilan-4.md)

## Kod (devam)

```javascript
function ciz(ctx, s, rekor)
{
    var g = ctx.get("tahta");

    g.removeAll();
    g.rect(0, 0, EN * KARE, BOY * KARE, 0xff20242d);

    if (s.yem) g.rect(s.yem[0] * KARE + 2, s.yem[1] * KARE + 2, KARE - 4, KARE - 4, 0xffe5564f);

    for (var i = 0; i < s.g.length; i++) g.rect(s.g[i][0] * KARE, s.g[i][1] * KARE, KARE - 1, KARE - 1, i === 0 ? 0xffb6f2c8 : 0xff45c97a);

    ctx.get("bilgi").label("Puan: " + s.puan + "   §7Rekor: " + rekor);
}

function adim(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad), ctx = p ? p.getUIContext() : null, s = oku(ad);

    if (!ctx || ctx.isClosed() || !ctx.get("tahta") || !s || s.jeton !== jeton) return;

    if (s.sira.length > 0) s.yon = s.sira.shift();                   // her adımda en çok bir dönüş

    var bas = [s.g[0][0] + YON[s.yon][0], s.g[0][1] + YON[s.yon][1]];

    if (!DUVAR) bas = [(bas[0] + EN) % EN, (bas[1] + BOY) % BOY];

    var yedi = s.yem && bas[0] === s.yem[0] && bas[1] === s.yem[1];

    if (!yedi) s.g.pop();                    // önce kuyruk çekilir: kuyruğun boşalttığı kareye girilebilir

    if (carpti(s.g, bas)) { bitir(p, ctx, s); ctx.sendToPlayer(); return; }

    s.g.unshift(bas);

    if (yedi)
    {
        s.puan++;
        s.yem = yemKoy(s.g);
        p.playStaticSound("minecraft:entity.generic.eat", 0.6, 1.3);
    }

    yaz(ad, s);
    ciz(ctx, s, p.getStates().getNumber("yilan_rekor"));
    ctx.sendToPlayer();
    c.scheduleScript(Math.max(HIZLI, YAVAS - Math.floor(s.puan / 8)), function (x) { adim(x, ad, jeton); });
}
```
