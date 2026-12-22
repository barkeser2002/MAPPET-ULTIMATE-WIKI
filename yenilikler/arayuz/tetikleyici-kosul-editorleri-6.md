# Tetikleyici ve koşul editörleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 6/9 · [önceki](tetikleyici-kosul-editorleri-5.md) · [sonraki](tetikleyici-kosul-editorleri-7.md)

### `save_morph` — `SaveMorphTriggerBlock`

- Bu blok bir pozu kaydeder, sonra uygular. `morph` alanı NBT olarak tutulur; `sanitizeTag` yalnız `Name`, `Pose`, `CustomPose`, `BodyParts` alanlarını bırakır.
- `isEmpty()`: `morph` yoksa ya da `Pose`, `CustomPose`, `BodyParts` üçü de yoksa `true`.
- `trigger`: hedef `EntityPlayerMP` ise `applyToPlayer`, `EntityNpc` ise `applyToNpc`.
  - Oyuncu: mevcut morph (`Morphing` yeteneği) varsa onu temel alır. Yoksa `blockbuster.alex` ya da `blockbuster.fred` (kayıtlı adda "alex" geçerse alex) ve oyuncu adından `minecraft:skins/<ad>` skin'i kullanılır. Sonra kaydedilen poz uygulanır ve `MorphAPI.morph(player, morph, true)` çağrılır.
  - NPC: mevcut morph varsa onu, yoksa kayıtlı `morph`'u temel alır; `npc.setMorph(morph)` ve `sendNpcStateChangePacket()` çağrılır.
- `BodyParts` birleştirilir: temel morph'un parçaları kalır, kayıtlı parçalardan eşit olmayanlar eklenir.
- Panelde morph düzenleyicisi (`GuiNestedEdit`) kaydedilen morph'u `sanitizeMorph` ile temizler; altta "Yalnızca poz, özel poz ve vücut parçaları kaydedilir..." (`mappet.gui.triggers.morph.only_pose_custom_pose_and`) yazısı çıkar.

### Ortak: `Trigger`

- `Trigger.trigger(DataContext)` blok yoksa hemen döner. Blokları sırayla çalıştırır; bir blok olayı iptal ederse sonraki bloklar çalışmaz. Blok varsa `MappetProfiler` (tür `ProfileKind.TRIGGER`) ile süreyi ölçer. Ad, `profileId` alanıdır (ör. global tetikleyicinin anahtarı `server_tick`); `null` ise `(inline)` yazılır. `profileId` kaydedilmez ve kopyalanmaz (`transient`).
- `Trigger.copy` ve `deserializeNBT` bloklarını yeniden oluşturur; `recalculateEmpty()` tüm blokların `isEmpty()` sonucuna göre tetikleyicinin boş olup olmadığını hesaplar.
