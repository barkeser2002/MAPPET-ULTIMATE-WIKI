# IScriptNpc

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](index-2.md)

Mappet NPC'si: durum, davranış, savaş ayarları, binicilik ve devriye.

- Nasıl alınır: `world.spawnNpc(...)` ya da `isNPC()` denetiminden sonra varlığın kendisi
- Üst sınıf: [IScriptEntity](../IScriptEntity/index.md); oradaki yöntemler burada da çağrılır
- Ayrıca bak: [NPC yönetimi](../../rehberler/npc/index.md)
- Özgün İngilizce Javadoc: [ai/api/IScriptNpc.txt](../../ai/api/IScriptNpc.txt)

Yöntem grupları: [Kimlik ve durum](index.md) · [Davranış](index-2.md) · [Savaş ve dayanıklılık](index-3.md) · [Binek ve görünüm](index-4.md) · [Devriye](index-4.md)

## Kimlik ve durum

- [`getNpcId`](getNpcId.md): NPC'nin Mappet panelindeki kimliğini döndürür
- [`getNpcState`](getNpcState.md): NPC'nin şu anki durum adını döndürür (panelde tanımlanan durumlardan biri)
- [`setNpcState`](setNpcState.md): NPC'yi panelde tanımlı başka bir duruma geçirir; görünüm, hız ve can o duruma göre değişir
- [`getFaction`](getFaction.md): NPC'nin fraksiyon adını döndürür
- [`getMappetNpc`](getMappetNpc.md): Ham `EntityNpc` nesnesini döndürür
