# Örnek: Susuzluk

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](susuzluk.md) · [sonraki](susuzluk-3.md)

## Kod (devam)

```javascript
function main(c)
{
    var hepsi = c.getServer().getAllPlayers();

    for (var i = 0; i < hepsi.size(); i++)
    {
        var p = hepsi.get(i), st = p.getStates(), mod = p.getGameMode();

        if (mod === 1 || mod === 3 || p.getHp() <= 0 || st.getNumber("rp_afk") === 1) continue;

        var su = Math.max(0, suOku(st) - AZALMA * (p.isSprinting() ? KOSU_CARPANI : 1));

        st.setNumber("rp_su", su);

        if (su < 40) p.sendActionBar(cubuk(su));
        if (su < 20) p.applyPotion(mappet.getPotion("slowness"), 120, 0, false);
        if (su <= 0 && p.getHp() > 2) p.damage(1);                 // susuzluk tek başına öldürmesin
    }
}

// On karelik gösterge
function cubuk(su)
{
    var dolu = Math.ceil(su / 10), s = "§b";

    for (var i = 0; i < 10; i++)
    {
        if (i === dolu) s += "§8";

        s += "|";
    }

    return "§7Su " + s + " §f%" + Math.ceil(su);
}
```
