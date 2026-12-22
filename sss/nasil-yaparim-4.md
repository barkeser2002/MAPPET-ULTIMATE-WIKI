# SSS: Nasıl yaparım

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 4/6 · [önceki](nasil-yaparim-3.md) · [sonraki](nasil-yaparim-5.md)

## Hedef, hasar, yaratık

- **Baktığı oyuncuyu nasıl bulurum?** `p.rayTrace(16)`, sonra `isEntity()` ve `getEntity()`. [bakılan varlık](../rehberler/hedefleme/bakilan-varlik.md)
- **Çevremdekileri nasıl bulurum?** `dunya.getEntities(x, y, z, 8)` [yarıçap taraması](../rehberler/hedefleme/yaricap-taramasi.md)
- **Hasarı nasıl veririm?** `hedef.damageAs(p, 6);` vuran sen sayılırsın. [hasar verme](../rehberler/hasar/hasar-verme.md)
- **Hasarı nasıl engellerim?** `entity_damaged` tetikleyicisinde `c.cancel();` [çalışma O7](../calismalar/orta/hasar-kalkani.md)
- **Yaratık nasıl çağırırım?** `dunya.spawnEntity("minecraft:zombie", x, y, z);`
- **NPC nasıl çağırırım?** `dunya.spawnNpc("asker", x, y, z);` ad paneldeki NPC adıdır. [NPC çağırma](../rehberler/npc/npc-cagirma.md)
- **Morph nasıl giydiririm, nasıl çıkarırım?** `p.setMorph(mappet.createMorph(metin));` ve `p.setMorph(null);` [morph oluşturma](../rehberler/morph/morph-olusturma.md)
