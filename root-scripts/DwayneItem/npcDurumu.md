# DwayneItem.js — npcDurumu() (satır 418)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  NPC OLUM IZLEME: NPC ölünce elindeki eşya yere düşer
//  Eşya, seçim anındaki SNBT'sinden /summon ile yere bırakılır.
// ---------------------------------------------------
// -1: bilinmiyor (API yok), 0: yaşıyor, 1: öldü
// NPC'nin cani (getHp) uzerinden olum kontrolu. Can okunamaz olursa (NPC dunyadan kalkti) olmus sayilir.
function npcDurumu(npc, takip)
{
    try
    {
        var hp = Number(npc.getHp());

        takip.gorulduMu = true;

        return hp <= 0 ? 1 : 0;
    }
    catch (e)
    {
        // Daha once canini okuyabildiysek ve simdi okunamiyorsa NPC kalkmistir (olmus)
        return takip.gorulduMu ? 1 : -1;
    }
}
```
