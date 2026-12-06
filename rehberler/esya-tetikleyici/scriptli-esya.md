# Rehber: Scriptli eşya nedir, nasıl kurulur

[← Scriptli eşyalar](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](scriptli-esya-2.md)

Scriptli eşya, NBT etiketinde `ScriptedItem` bloğu taşıyan herhangi bir eşyadır. Blok, her biri bir ana bağlı tetikleyicilerden oluşur; tetikleyicinin içine sırayla çalışacak bloklar (komut, morph, script ve diğerleri) eklenir. Eşyanın türü önemli değildir: arşivde en çok `blockbuster:gun` (3.975) ve `mappet:custom_item` (2.997) kullanılmış, kalanı başka modların kılıç, asa ve yaylarıdır.

Kurmak için eşyayı eline al ve Mappet'in tuş ayarlarındaki "scriptli eşya düzenleyicisini aç" tuşuna bas. Düzenleyicide görünen ad, açıklama satırları ve tetikleyiciler ayarlanır.

Eşyanın etiketi kabaca şöyledir (kısaltıldı):

```
{
  display: { Name: "§b§lIşınlanma§r" },
  ScriptedItem: {
    InteractWithAir: { Blocks: [
      { Type: "script", Script: "TP.js", Function: "", Frequency: 1 }
    ] },
    AttackEntity: { Blocks: [] },
    ...
  }
}
```

Tetikleyiciler ve arşivde kaç eşyada dolu oldukları:

- Sağ tık: `InteractWithAir` (3.871), `InteractWithBlock` (3.152), `InteractWithEntity` (2.833). Üçü ayrı tetikleyicidir, bkz. [sağ tıkın üç tetikleyicisi](sag-tik.md).
- Vuruş: `AttackEntity` (2.653), `HitBlock` (96).
- Elde tutma: `StartedHolding` (744), `StoppedHolding` (799), `OnHolderTick` (95), bkz. [tutma tetikleyicileri](tutma.md).
- Kullanma (yeme, içme, yay germe): `UseStart` (26), `UseStop` (20), `OnUseTick`, `FinishedUsing` (152).
- Yerden alma ve atma: `Pickup`, `FirstPickup`, `Toss` (birer eşyada).
- Blok: `BreakBlock`, `PlaceBlock` (arşivde hiç kullanılmamış).
- Kalkan: `ShieldBlock`, `ShieldReflect`.
