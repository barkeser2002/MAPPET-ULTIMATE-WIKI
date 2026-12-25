# Tetikleyici ve koşul editörleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 6/9 · [önceki](tetikleyici-kosul-editorleri-5.md) · [sonraki](tetikleyici-kosul-editorleri-7.md)

### `save_morph` — `SaveMorphTriggerBlock`

- Bu blok bir pozu kaydeder, sonra uygular. `morph` alanında yalnız `Name`, `Pose`, `CustomPose`, `BodyParts` kalır; hedef kendi görünümünü (skin) korur.
- **Sequencer (1.3.38 ve üstü):** her adımın pozu, animasyonu ve süresi de kaydedilir; hedef adımları kendi görünümüyle oynatır. Eski sürümde kaydettiğin sequencer'ı yeniden seç. Bu kısım oyunda denenmedi, yalnız kod testinden geçti.
- Poz, özel poz, vücut parçası ve adım yoksa blok boş sayılır (`isEmpty()`).
- Oyuncu: mevcut morph'u temel alır. Yoksa `blockbuster.alex` ya da `blockbuster.fred` (kayıtlı adda "alex" geçerse alex) ve oyuncu adından `minecraft:skins/<ad>` skin'i kullanılır.
- NPC: mevcut morph'u, yoksa kayıtlı `morph`'u temel alır.
- `BodyParts` birleştirilir: temel morph'un parçaları kalır, kayıtlı parçalardan eşit olmayanlar eklenir.
- Panelde morph seçicinin altında "Yalnızca poz, özel poz ve vücut parçaları kaydedilir; sequencer morph'ta her adımın pozu ve süresi..." yazısı çıkar.

### Ortak: `Trigger`

- `Trigger.trigger(DataContext)` blok yoksa hemen döner. Blokları sırayla çalıştırır; bir blok olayı iptal ederse sonraki bloklar çalışmaz. Blok varsa `MappetProfiler` (tür `ProfileKind.TRIGGER`) ile süreyi ölçer. Ad, `profileId` alanıdır (ör. global tetikleyicinin anahtarı `server_tick`); `null` ise `(inline)` yazılır. `profileId` kaydedilmez ve kopyalanmaz (`transient`).
- `Trigger.copy` ve `deserializeNBT` bloklarını yeniden oluşturur; `recalculateEmpty()` tüm blokların `isEmpty()` sonucuna göre tetikleyicinin boş olup olmadığını hesaplar.
