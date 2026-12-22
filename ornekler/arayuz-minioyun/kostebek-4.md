# Örnek: Köstebek

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](kostebek-3.md) · [sonraki](kostebek-5.md)

## Kod (devam)

```javascript
function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext(), ad = String(p.getName()), s = oku(ad);

    if (!ctx || ctx.isClosed() || !s) return;

    var son = String(ctx.getLast() || "");

    if (son === "basla" && s.jeton === "")
    {
        s = { jeton: "ilk", puan: 0, yer: -1, altin: false, bitis: Date.now() + SURE * 1000 };
        yaz(ad, s);
        ctx.get("basla").enabled(false);
        sira(c, ad, "ilk");
        return;
    }

    if (son.indexOf("d_") !== 0 || s.jeton === "") return;

    if (Number(son.substring(2)) !== s.yer)  // boşa vurmak bir puan götürür
    {
        s.puan = Math.max(0, s.puan - 1);
        yaz(ad, s);
        bilgi(ctx, s);
        p.playStaticSound("minecraft:block.note.bass", 0.5, 0.7);
        return;
    }

    s.puan += s.altin ? 3 : 1;
    yaz(ad, s);
    p.playStaticSound("minecraft:block.note.pling", 0.7, s.altin ? 2 : 1.4);
    sira(c, ad, s.jeton);                    // yakalanınca bekleme, hemen yenisi çıksın
}

function bitir(p, ctx, s)
{
    var st = p.getStates(), rekor = st.getNumber("kostebek_rekor");

    if (s.puan > rekor) st.setNumber("kostebek_rekor", s.puan);

    s.jeton = "";
    s.yer = -1;
    yaz(String(p.getName()), s);
    ctx.get("bilgi").label("Bitti! Puan: " + s.puan + (s.puan > rekor ? " §eYeni rekor" : " §7Rekor: " + rekor));
    ctx.get("basla").label("Tekrar").enabled(true);
    p.playStaticSound("minecraft:entity.player.levelup", 0.7, 1);
}
```
