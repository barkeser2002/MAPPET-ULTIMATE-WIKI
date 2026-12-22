# VoidMultitoolPolat.js — üst seviye kod

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
var OYUNCU_MORPH_NBT = '{EntityData:{ForgeCaps:{"wizardryutils:summonedcreaturedata":{followOwner:0b},"mahoutsukai:mahou":{MAHOUTSUKAI_PLAYER_PREV_YAW:0.0f,MAHOUTSUKAI_SHOW_MAHOU:1b,MAHOUTSUKAI_MANA_FULL:1b,MAHOUTSUKAI_MANA_UP_COUNTER:100,MAHOUTSUKAI_PLAYER_POSSESSING:0b,MAHOUTSUKAI_AUTHORITY_HIT:0b,MAHOUTSUKAI_LAST_RECIPE_CLOTH:0b,MAHOUTSUKAI_PLAYER_HAS_MAGIC:0b,MAHOUTSUKAI_PLAYER_CHARGE_RATE:0.1d,MAHOUTSUKAI_PLAYER_DAMAGE_EXCHANGE_USES:0,MAHOUTSUKAI_PLAYER_PREV_PITCH:0.0f,MAHOUTSUKAI_KODOKU_VALUE:0,MAHOUTSUKAI_PLAYER_MAX_MANA:100,MAHOUTSUKAI_PLAYER_STORED_MANA:100,MAHOUTSUKAI_PLAYER_OLD_DIMENSION:0,MAHOUTSUKAI_PLAYER_PROTECTIVE_DISPLACEMENT_USES:0,MAHOUTSUKAI_CANCEL_TIME:-1L,MAHOUTSUKAI_PLAYER_DEATH_COLLECTION_USES_LEFT:0.0f},"techguns:deathtype":{},"llibrary:extendedentitydatacapability":{"mm:living":{frozenYaw:0.0f,freezeProgress:0.0f,frozenPitch:0.0f,prevHasAI:0b,frozenYawHead:0.0f,frozenEntityID:-1,frozenLimbSwingAmount:0.0f,frozenRenderYawOffset:0.0f,frozenSwingProgress:0.0f}},"ancientspellcraft:deathmarkcapability":{}},PersistenceRequired:0b,AbsorptionAmount:0.0f,UpdateBlocked:0b,SurgeAABB:[-0.30000001192092896d,0.0d,-0.30000001192092896d,0.30000001192092896d,1.7999999523162842d,0.30000001192092896d]},Scale:1.0f,Settings:{Hands:1b,Speed:0.120000005f,Action:"null",ShadowOption:0,Abilities:["fly","night_vision"],Updates:1b,HP:300,Attack:"null",Hostile:1b},Name:"pearlstudios:fallen",ForcedSettings:1b}';
var TICK_ARALIK = 2;              // Kontrol hızı (tick). 20 tick = 1 sn
var DEBUG = false;                // true yaparsan neyin algılandığını sana yazar (sorun giderme için)
var TARAMA_MENZIL = 8;            // Diğer oyuncuların baktığı yer en fazla kaç blok uzakta taransın
```
