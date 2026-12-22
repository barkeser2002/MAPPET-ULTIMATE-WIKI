# Örnek: Üniformayla sızma

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](uniforma-ile-sizma-2.md) · [sonraki](uniforma-ile-sizma-4.md)

## Kod (devamı)

```javascript
function ortayaCik(st)
{
    if (st.has("sizma.gercek")) st.setNumber("factions." + FRAKSIYON, st.getNumber("sizma.gercek"));
    else st.reset("factions." + FRAKSIYON);                 // hiç puanı yoktu: varsayılan tutuma dön

    st.reset("sizma.gercek");
    st.reset("sizma.ortulu");
}

function subayGordu(c, p)
{
    var yakin = cevredekiler(c, p, SUBAY_UZAKLIK);

    for (var i = 0; i < yakin.length; i++) if (String(yakin[i].getNpcId()) === SUBAY) return true;

    return false;
}

// Örtülüyken bir hayduta vurursan yakalanırsın
function hasar(c)
{
    var npc = c.getSubject(), p = c.getObject();

    if (!npc || !npc.isNPC() || !p || !p.isPlayer() || String(npc.getFaction()) !== FRAKSIYON) return;
    if (p.getStates().getNumber("sizma.ortulu") === 1) yakalan(c, p, "§cHaydut: §fİçimizde bir hain var!");
}

function yakalan(c, p, soz)
{
    var st = p.getStates();

    ortayaCik(st);
    st.setNumber("sizma.ifsa", Date.now() + IFSA_DK * 60000);
    p.send(soz);
    p.sendTitle("§4Yakalandın!");
    p.playStaticSound("minecraft:entity.vindication_illager.ambient", 1, 0.7);

    var yakin = cevredekiler(c, p, 20);

    for (var i = 0; i < yakin.length; i++) yakin[i].setTarget(p);
}

// Oyuncunun çevresindeki bu fraksiyondan NPC'ler
function cevredekiler(c, p, r)
{
    var y = p.getPosition(), hepsi = p.getWorld().getEntities(y.x, y.y, y.z, r), sonuc = [];

    for (var i = 0; i < hepsi.size(); i++)
    {
        var v = hepsi.get(i);

        if (v.isNPC() && v.getHp() > 0 && String(v.getFaction()) === FRAKSIYON) sonuc.push(v);
    }

    return sonuc;
}
```
