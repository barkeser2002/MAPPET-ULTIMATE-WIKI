# Örnek: Üniformayla sızma

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](uniforma-ile-sizma.md) · [sonraki](uniforma-ile-sizma-3.md)

## Kod (devamı)

```javascript
// Dört parçanın görünen adı renk koduyla birlikte aynı olmalı: örste § yazılamadığı için taklit edilemez
var PARCALAR = { getHelmet: "§cHaydut Başlığı", getChestplate: "§cHaydut Yeleği", getLeggings: "§cHaydut Pantolonu", getBoots: "§cHaydut Çizmesi" };

function tik(c)
{
    var oyuncular = c.getServer().getAllPlayers();

    for (var i = 0; i < oyuncular.size(); i++)
    {
        var p = oyuncular.get(i), st = p.getStates();
        var ortulu = st.getNumber("sizma.ortulu") === 1;
        var giyili = tamGiyili(p) && Date.now() > st.getNumber("sizma.ifsa");

        if (giyili && !ortulu) gizlen(p, st);
        else if (!giyili && ortulu) ortayaCik(st);

        if (giyili && ortulu && subayGordu(c, p)) yakalan(c, p, "§cReis: §fSen de kimsin? Bu bizden değil! YAKALAYIN!");
    }
}

function tamGiyili(p)
{
    for (var yontem in PARCALAR)
    {
        var y = p[yontem]();                                // p.getHelmet(), p.getChestplate()...

        if (!y || y.isEmpty() || String(y.getDisplayName()) !== PARCALAR[yontem]) return false;
    }

    return true;
}

function gizlen(p, st)
{
    var anahtar = "factions." + FRAKSIYON;

    if (st.has(anahtar)) st.setNumber("sizma.gercek", st.getNumber(anahtar));   // eski puanı sakla

    st.setNumber("sizma.ortulu", 1);
    st.setNumber(anahtar, ORTULU_PUAN);
    p.sendActionBar("§8Artık onlardan biri gibi görünüyorsun...");
}
```
