# Örnek: Yılan

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](yilan-3.md) · [sonraki](yilan-5.md)

## Kod (devam)

```javascript
function carpti(g, bas)
{
    if (bas[0] < 0 || bas[1] < 0 || bas[0] >= EN || bas[1] >= BOY) return true;

    for (var i = 0; i < g.length; i++) if (g[i][0] === bas[0] && g[i][1] === bas[1]) return true;

    return false;
}

function bitir(p, ctx, s)
{
    var st = p.getStates(), rekor = st.getNumber("yilan_rekor");

    if (s.puan > rekor) st.setNumber("yilan_rekor", s.puan);

    s.jeton = "";
    yaz(String(p.getName()), s);
    ctx.get("bilgi").label("§cÇarptın! §fPuan: " + s.puan + (s.puan > rekor ? "  §eYeni rekor" : ""));
    ctx.get("basla").label("Tekrar").visible(true);
    p.playStaticSound("minecraft:block.note.bass", 0.8, 0.6);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName()), s = oku(ad);

    if (!ctx || ctx.isClosed() || !s) return;

    var tus = String(ctx.getHotkey() || "");

    if (String(ctx.getLast()) === "basla" && s.jeton === "")
    {
        s = yeniOyun();
        s.jeton = String(Math.random());
        yaz(ad, s);
        ctx.get("basla").visible(false);

        var jeton = s.jeton;

        c.scheduleScript(10, function (x) { adim(x, ad, jeton); });
    }
    else if (YON[tus] && s.jeton !== "" && s.sira.length < 2)
    {
        var son = s.sira.length > 0 ? s.sira[s.sira.length - 1] : s.yon;

        // Aynı yön ve tam geri dönüş sayılmaz
        if (YON[son][0] === YON[tus][0] || YON[son][1] === YON[tus][1]) return;

        s.sira.push(tus);
        yaz(ad, s);
    }
}
```
