# KlonlanmaLal.js

[← Master](../../wiki.md) · Ham kod: [KlonlanmaLal.js](../../raw/SUNUCU-SKR%C4%B0PTLER/KlonlanmaLal.js)

Oyuncunun yanında onunla yürüyen, aynı yöne bakan 1 ile 16 arası klon çıkarır. Klonlar morph'u, eldeki eşyayı, zırhı ve etkileri kopyalar, hasar almaz.

**Çalıştırma:** Sohbet tetikleyicisine bağla: `!klon`, `!klon 6`, `!klon yenile 4`, `!klon temiz`, `!klon durum`. Elle: `/mp script exec @p KlonlanmaLal`; silmek için `temizle`. Blockbuster aktörü kullanır, olmazsa Mappet NPC'si dener.

**Ayarlar:**

- `DEFAULT_COUNT` = 4: sayı verilmezse
- `MAX_COUNT` = 16: en çok klon
- `CLONE_RADIUS` = 1.45: dizilim aralığı

**Dikkat:**

- `isOwner` yazılmış ama hiç çağrılmıyor: sohbete bağlanırsa herkes kullanır ve öncekinin klonlarını siler.
- Sunucu kapanırsa kayıt silinir; kalan klonları `!klon temiz` bulamaz.

Java.type: `mchorse.mappet.entities.EntityNpc`, `mchorse.mappet.api.npcs.Npc`, `mchorse.mappet.api.npcs.NpcState`, `mchorse.mappet.api.scripts.code.entities.ScriptNpc`, `mchorse.metamorph.api.MorphUtils`, `net.minecraft.potion.PotionEffect`, `java.lang.Float`

Mappet API: `get`, `set`, `playSound`, `createCompound`, `spawnEntity`, `getMinecraftWorld`, `createMorph`, `getBlock`, `getParticleType`, `spawnParticles`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [defaultState()](defaultState.md)
- [loadState()](loadState.md)
- [saveState()](saveState.md)
- [main()](main.md)
- [start()](start.md)
- [temizle()](temizle.md)
- [handleCommand()](handleCommand.md)
- [spawnClones()](spawnClones.md)
- [createCloneEntity()](createCloneEntity.md)
- [createActorClone()](createActorClone.md)
- [createNpcClone()](createNpcClone.md)
- [setupCommonClone()](setupCommonClone.md)
- [clearClones()](clearClones.md)
- [klonLoop()](klonLoop.md)
- [updateClone()](updateClone.md) (2 parça)
- [polishClone()](polishClone.md)
- [syncMorph()](syncMorph.md)

[sonraki → index-2](index-2.md)
