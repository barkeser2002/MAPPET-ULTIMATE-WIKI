# dovus.js — analiz

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 4/10 · [önceki](_analiz-3.md) · [sonraki](_analiz-5.md)

## Kullanılan Mappet API (1/2)
| Sınıf | Yöntemler | Nerede |
|---|---|---|
| `IScriptEvent` | [`getSubject`](../../api/IScriptEvent/getSubject.md), [`getObject`](../../api/IScriptEvent/getObject.md), [`getWorld`](../../api/IScriptEvent/getWorld.md), [`getServer`](../../api/IScriptEvent/getServer.md) | [main()](main.md), [hedefBulOyuncu()](hedefBulOyuncu.md), [oyuncuAl()](oyuncuAl.md) |
| `IScriptEvent` | [`scheduleScript`](../../api/IScriptEvent/scheduleScript.md) | [dovusBaslat()](dovusBaslat-2.md) |
| `IScriptEvent` | [`executeCommand`](../../api/IScriptEvent/executeCommand.md) | [runCmd()](runCmd.md) |
| `IScriptServer` | [`getPlayer`](../../api/IScriptServer/getPlayer.md) | [oyuncuAl()](oyuncuAl.md) |
| `IScriptFactory` | [`getParticleType`](../../api/IScriptFactory/getParticleType.md), [`getPotion`](../../api/IScriptFactory/getPotion.md), [`createMorph`](../../api/IScriptFactory/createMorph.md), [`getLogger`](../../api/IScriptFactory/getLogger.md) | [fx()](fx.md), [iksir()](iksir.md), [morphUygula()](morphUygula.md), [hata()](hata.md) |
| `IMappetLogger` | [`error`](../../api/IMappetLogger/error.md) | [hata()](hata.md) |
| `IScriptWorld` | [`spawnParticles`](../../api/IScriptWorld/spawnParticles.md), [`playSound`](../../api/IScriptWorld/playSound.md) | [fx()](fx.md), [toz()](toz.md), [ses()](ses.md) |
| `IScriptWorld` | [`getBlock`](../../api/IScriptWorld/getBlock.md), [`getEntities`](../../api/IScriptWorld/getEntities.md) | [blokKati()](blokKati.md), [hedefBulOyuncu()](hedefBulOyuncu.md), [iptal()](iptal.md) |
| `IScriptBlockState` | [`isAir`](../../api/IScriptBlockState/isAir.md), [`hasCollision`](../../api/IScriptBlockState/hasCollision.md) | [blokKati()](blokKati.md) |
