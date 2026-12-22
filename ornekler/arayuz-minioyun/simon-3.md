# Örnek: Simon

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](simon-2.md) · [sonraki](simon-4.md)

## Kod (devam)

```javascript
function goster(c, ad, i, yak, jeton)
{
    var ctx = baglam(c, ad), s = oku(ad);

    if (!ctx || !s || s.jeton !== jeton) return;

    if (i >= s.sira.length)
    {
        s.evre = "tekrar";
        yaz(ad, s);
        ctx.get("basla").label("Sıra sende");
        ctx.sendToPlayer();
        return;
    }

    var r = s.sira[i], hizli = Math.min(4, Math.floor(s.sira.length / 4));

    ctx.get("r_" + r).background(yak ? PARLAK[r] : RENK[r]);
    ctx.sendToPlayer();

    if (yak) c.getServer().getPlayer(ad).playStaticSound("minecraft:block.note.harp", 0.8, TON[r]);

    c.scheduleScript(yak ? YANMA - hizli : ARA, function (x) { goster(x, ad, yak ? i : i + 1, !yak, jeton); });
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName()), s = oku(ad);

    if (!ctx || ctx.isClosed() || !s) return;

    var son = String(ctx.getLast() || "");

    if (son === "basla" && s.evre === "bos") { s.sira = []; yeniTur(c, p, ctx, s); return; }
    if (son.indexOf("r_") !== 0 || s.evre !== "tekrar") return;

    var r = Number(son.substring(2));

    p.playStaticSound("minecraft:block.note.harp", 0.8, TON[r]);

    if (r !== s.sira[s.yer]) { bitir(p, ctx, s); return; }

    s.yer++;

    if (s.yer === s.sira.length) yeniTur(c, p, ctx, s);
    else yaz(ad, s);
}

function bitir(p, ctx, s)
{
    var puan = s.sira.length - 1, st = p.getStates();

    if (puan > st.getNumber("simon_rekor")) st.setNumber("simon_rekor", puan);

    s.evre = "bos";
    yaz(String(p.getName()), s);
    ctx.get("basla").label("Yanlış! Puan: " + puan + " - Tekrar");
    ctx.get("rekor").label("Rekor: " + st.getNumber("simon_rekor"));
    p.playStaticSound("minecraft:block.note.bass", 1, 0.5);
}
```
