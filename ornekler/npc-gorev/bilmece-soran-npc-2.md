# Örnek: Bilmece soran NPC

[← NPC ve görev örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](bilmece-soran-npc.md) · [sonraki](bilmece-soran-npc-3.md)

## Kod (devamı)

```javascript
function tikla(c)
{
    var npc = c.getSubject();
    var p = c.getPlayer();

    if (!npc || !npc.isNPC() || !p) return;

    var st = p.getStates();
    var sira = st.getNumber("bilmece.sira");
    var acik = oku(p);

    if (sira >= BILMECELER.length) { soyle(p, "Bütün bilmecelerimi çözdün, bilge yolcu."); return; }
    if (acik && Date.now() < acik.bitis) { soyle(p, BILMECELER[sira].soru + " §8(cevabı sohbete yaz)"); return; }

    var y = npc.getPosition();

    mappet.set("bilmece." + p.getName(), JSON.stringify({ bitis: Date.now() + SURE_SN * 1000, hak: HAK, x: y.x, y: y.y, z: y.z }));
    soyle(p, BILMECELER[sira].soru);
    p.send("§7Cevabını sohbete yaz. " + HAK + " hakkın ve " + SURE_SN + " saniyen var.");
}
```
