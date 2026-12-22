# Örnek: Dedektif görevi

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](dedektif-gorevi.md) · [sonraki](dedektif-gorevi-3.md)

## Kod (devamı)

```javascript
// blok: sağ tıklanınca bulunur. npc: panel kimliği bu olan NPC söyler.
var IPUCLARI = {
    gaz:    { ad: "Boş gaz yağı şişesi", blok: { x: 82, y: 66, z: -214 }, not: "Üstünde hanın mührü var." },
    ayak:   { ad: "Islak ayak izi",      blok: { x: 90, y: 64, z: -220 }, not: "Dereye doğru gidiyor, sağ ayak sürüklenmiş." },
    borc:   { ad: "Yırtık borç senedi",  blok: { x: 120, y: 65, z: 78 },  not: "Değirmencinin tüccara borcu varmış." },
    cocuk:  { ad: "Çocuğun gördüğü",     npc: "koylu_cocuk", not: "\"Topallayan bir adam dereye bir şey attı.\"" },
    hanci:  { ad: "Hancının sözü",       npc: "hanci", not: "\"O gece tüccar bir şişe gaz yağı aldı benden.\"" }
};

var SUPHELILER = { degirmenci: "Değirmenci Hasan", tuccar: "Tüccar Behzat", hanci: "Hancı Rıza" };
var SUCLU = "tuccar";

function iz(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || p.getStates().getNumber(OLAY + ".acik") !== 1) return;

    for (var id in IPUCLARI)
    {
        var b = IPUCLARI[id].blok;

        if (b && c.getValue("x") === b.x && c.getValue("y") === b.y && c.getValue("z") === b.z) bul(p, id);
    }
}

function tanik(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var acik = p.getStates().getNumber(OLAY + ".acik") === 1;

    for (var id in IPUCLARI)
    {
        if (IPUCLARI[id].npc !== String(npc.getNpcId())) continue;

        p.send("§7" + (acik ? IPUCLARI[id].not : "\"Yangın mı? Komiserle konuş, ben karışmam.\""));

        if (acik) bul(p, id);
    }
}
```
