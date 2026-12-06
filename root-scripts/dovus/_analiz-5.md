# dovus.js — analiz

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 5/10 · [önceki](_analiz-4.md) · [sonraki](_analiz-6.md)

## Kullanılan Mappet API (2/2)
| Sınıf | Yöntemler | Nerede |
|---|---|---|
| `IScriptEntity` | [`getPosition`](../../api/IScriptEntity/getPosition.md), [`getLook`](../../api/IScriptEntity/getLook.md), [`getEyeHeight`](../../api/IScriptEntity/getEyeHeight.md), [`getName`](../../api/IScriptEntity/getName.md) | [pos()](pos.md), [hedefBulOyuncu()](hedefBulOyuncu.md), [pName()](pName.md) |
| `IScriptEntity` | [`setPosition`](../../api/IScriptEntity/setPosition.md), [`setRotations`](../../api/IScriptEntity/setRotations.md), [`setFallDistance`](../../api/IScriptEntity/setFallDistance.md) | [dovusBaslat()](dovusBaslat-3.md) |
| `IScriptEntity` | [`getMorph`](../../api/IScriptEntity/getMorph.md), [`setMorph`](../../api/IScriptEntity/setMorph.md) | [morphMetni()](morphMetni.md), [morphUygula()](morphUygula.md) |
| `IScriptEntity` | [`applyPotion`](../../api/IScriptEntity/applyPotion.md), [`hasPotion`](../../api/IScriptEntity/hasPotion.md), [`removePotion`](../../api/IScriptEntity/removePotion.md) | [iksir()](iksir.md), [iksirKaldir()](iksirKaldir.md) |
| `IScriptEntity` | [`damage`](../../api/IScriptEntity/damage.md), [`isPlayer`](../../api/IScriptEntity/isPlayer.md), [`isSame`](../../api/IScriptEntity/isSame.md), [`getStates`](../../api/IScriptEntity/getStates.md) | [hasarUygula()](hasarUygula.md), [hedefBulOyuncu()](hedefBulOyuncu.md), [main()](main.md) |
| `IScriptPlayer` | [`send`](../../api/IScriptPlayer/send.md) | [main()](main.md), [dovusBitir()](dovusBitir.md) |
| `IMappetStates` | [`getNumber`](../../api/IMappetStates/getNumber.md), [`setNumber`](../../api/IMappetStates/setNumber.md), [`getString`](../../api/IMappetStates/getString.md) | [gn()](gn.md), [iptal()](iptal.md), [gs()](gs.md) |
