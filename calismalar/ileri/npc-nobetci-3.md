# Çalışma İ5: Nöbetçi NPC

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](npc-nobetci-2.md) · [sonraki](npc-nobetci-4.md)

```javascript
function omur(c, ad, kimlik)
{
    var npc = c.getServer().getEntity(kimlik);
    var p = c.getServer().getPlayer(ad);
    var kayitli = p ? String(p.getStates().getString("nobetci_id")) === kimlik : false;

    if (!npc || npc.getHp() <= 0) { if (kayitli) gonder(p, null); return; }    // öldü ya da kayboldu
    if (!kayitli) { npc.remove(); return; }                                     // sahibi çıktı ya da geri gönderdi
    if (Date.now() > p.getStates().getNumber("nobetci_bitis")) { gonder(p, npc); return; }

    var hedef = npc.getTarget();

    if (hedef && (hedef.getHp() <= 0 || hedef.isSame(p))) npc.setTarget(null);

    c.scheduleScript(ARALIK - 1, function (e) { omur(e, ad, kimlik); });      // içeriden bir tick eklenir
}

// entity_damaged tetikleyicisine bağlanır
function hasar(c)
{
    var kurban = c.getSubject();
    var saldiran = c.getValue("attacker");

    if (!kurban || !kurban.isPlayer() || !saldiran) return;
    if (!kurban.getStates().has("nobetci_id")) return;

    var npc = nobetciBul(c, kurban);

    if (!npc || saldiran.isSame(npc) || saldiran.isSame(kurban)) return;

    npc.setTarget(saldiran);
}
```
