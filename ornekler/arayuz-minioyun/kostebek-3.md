# Örnek: Köstebek

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](kostebek-2.md) · [sonraki](kostebek-4.md)

## Kod (devam)

```javascript
function sira(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad), ctx = p ? p.getUIContext() : null, s = oku(ad);

    if (!ctx || ctx.isClosed() || !ctx.get("d_0") || !s || s.jeton !== jeton) return;

    if (s.yer >= 0) ctx.get("d_" + s.yer).label("").background(0x4a3626);

    if (Date.now() >= s.bitis) { bitir(p, ctx, s); ctx.sendToPlayer(); return; }

    var yeni = Math.floor(Math.random() * (N * N - 1));

    s.yer = yeni >= s.yer && s.yer >= 0 ? yeni + 1 : yeni;           // aynı delikten art arda çıkmaz
    s.altin = Math.random() < ALTIN;
    s.jeton = String(Math.random());
    yaz(ad, s);
    ctx.get("d_" + s.yer).label("§l:3").background(s.altin ? 0xf0b23c : 0x9b6b43);
    bilgi(ctx, s);
    ctx.sendToPlayer();

    var j = s.jeton;

    c.scheduleScript(Math.max(EN_HIZLI, ILK - Math.floor(s.puan / 2)), function (x) { sira(x, ad, j); });
}

function bilgi(ctx, s) { ctx.get("bilgi").label("Puan: " + s.puan + "   Kalan: " + Math.max(0, Math.ceil((s.bitis - Date.now()) / 1000)) + " sn"); }
```
