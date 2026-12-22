# Örnek: Zamanlama çubuğu

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](zamanlama-cubugu-3.md) · [sonraki](zamanlama-cubugu-5.md)

## Kod (devam)

```javascript
function ciz(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad), ctx = p ? p.getUIContext() : null, s = oku(ad);

    if (!ctx || ctx.isClosed() || !s || s.jeton !== jeton) return;

    var g = ctx.get("cubuk"), o = OYUN[s.id];

    g.removeAll();
    g.rect(0, 0, W, 16, 0xff2b3344);
    g.rect(Math.round(s.yesil * W / 100), 0, Math.round(o.bolge * W / 100), 16, 0xff2f8f5b);
    g.rect(Math.round(imlec(s, Date.now()) * (W - 3) / 100), -2, 3, 20, 0xffffffff);
    ctx.get("bilgi").label("§l" + o.ad + "§r  " + s.tur + " / " + o.tur + "   §7Hata hakkı: " + s.hak);
    ctx.sendToPlayer();
    // Döngü içinden n yazınca n + 1 tick beklenir
    c.scheduleScript(ARALIK - 1, function (x) { ciz(x, ad, jeton); });
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName()), s = oku(ad);

    if (!ctx || !s || s.jeton === "") return;

    if (ctx.isClosed()) { bitir(c, p, s, false); return; }       // ESC ile kaçmak da kayıp sayılır
    if (String(ctx.getLast()) !== "bas" && String(ctx.getHotkey()) !== "bas") return;

    var o = OYUN[s.id], yer = imlec(s, Date.now());
    var oldu = yer >= s.yesil - 1 && yer <= s.yesil + o.bolge + 1;

    p.playStaticSound(oldu ? "minecraft:block.note.pling" : "minecraft:block.note.bass", 0.7, oldu ? 1.2 + s.tur * 0.2 : 0.6);

    if (oldu) s.tur++;
    else s.hak--;

    if (s.tur >= o.tur || s.hak < 0) { bitir(c, p, s, oldu); return; }

    s.yesil = rastgeleYer(o);                // her basıştan sonra yeşil alan yer değiştirir
    yaz(ad, s);
}
```
