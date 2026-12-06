# Proje P3: Muhafız ekibi

[← Projeler](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](muhafiz-ekibi.md) · [sonraki](muhafiz-ekibi-3.md)

## Adım 1: kayıt

```javascript
var SABLON = "muhafiz", KISI = 3, OMUR_MS = 300000, ARALIK = 10;

function ekipOku(p)
{
    var ham = String(p.getStates().getString("ekip"));

    if (ham)
    {
        try
        {
            var e = JSON.parse(ham);

            if (e && Array.isArray(e.uyeler)) return e;
        }
        catch (hata) {}
    }

    return { uyeler: [], kip: "izle", hedef: "", bitis: 0 };
}

function ekipYaz(p, e) { p.getStates().setString("ekip", JSON.stringify(e)); }

function canlilar(c, kimlikler)
{
    var liste = [];

    for (var i = 0; i < kimlikler.length; i++)
    {
        var npc = c.getServer().getEntity(kimlikler[i]);

        if (npc && npc.getHp() > 0) liste.push(npc);
    }

    return liste;
}

function kaldir(c, kimlikler)
{
    var liste = canlilar(c, kimlikler);

    for (var i = 0; i < liste.length; i++) liste[i].remove();
}
```
