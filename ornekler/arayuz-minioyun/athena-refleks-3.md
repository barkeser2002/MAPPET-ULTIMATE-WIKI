# Örnek: Athena refleks testi

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](athena-refleks-2.md) · [sonraki](athena-refleks-4.md)

## Kod (devam)

```javascript
function yesilYak(c, ad, jeton)
{
    var p = c.getServer().getPlayer(ad), s = oku(ad), ui = p ? p.getAthenaUI() : null;

    if (!ui || ui.isClosed() || !s || s.evre !== "bekle" || s.jeton !== jeton) return;

    ui.color("isik", "green");
    ui.text("bas", "BAS!");
    s.evre = "yesil";
    s.yesil = Date.now();
    yaz(ad, s);
}

function handler(c)
{
    var p = c.getSubject(), ad = String(p.getName()), s = oku(ad), ui = p.getAthenaUI();

    if (String(c.getValue("id")) !== "bas" || !s) return;

    if (s.evre === "hazir")
    {
        s.sureler = [];
        ui.text("sonuc", "");

        for (var i = 0; i < TUR; i++) { ui.text("t_" + i, "-"); ui.color("t_" + i, "dim"); }

        bekle(c, p, s);
    }
    else
    {
        var erken = s.evre === "bekle";
        var ms = erken ? ERKEN_CEZA : Date.now() - s.yesil;
        var no = s.sureler.length;

        s.sureler.push(ms);
        ui.text("t_" + no, erken ? "erken" : String(ms));
        ui.color("t_" + no, erken ? "red" : (ms < 300 ? "green" : "text"));
        p.playStaticSound(erken ? "minecraft:block.note.bass" : "minecraft:block.note.pling", 0.6, erken ? 0.6 : 1.5);

        if (s.sureler.length < TUR) bekle(c, p, s);
        else bitir(p, ui, s);
    }

    yaz(ad, s);
}
```
