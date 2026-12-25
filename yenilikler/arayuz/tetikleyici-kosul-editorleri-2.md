# Tetikleyici ve koşul editörleri

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 2/9 · [önceki](tetikleyici-kosul-editorleri.md) · [sonraki](tetikleyici-kosul-editorleri-3.md)

1. Koşul alanı olan bir editörde (`GuiCheckerElement`) mod düğmesiyle (yenileme simgesi) **koşul** ve **ifade** modu arasında geç. Koşul modunda "Koşulu düzenle..." (`mappet.gui.checker.edit`) düğmesi açılır, ifade modunda metin alanı gelir.
2. Koşul penceresi 0.6 × 0.8 oranında açılır (`GuiConditionOverlayPanel`). Blok ekleme, kopyalama ve sıralama tetikleyici penceresiyle aynıdır; kopya panoya `_ConditionCopy` ile yazılır.
3. Blok tipleri `CommonProxy.getConditionBlocks()` içinde kayıtlıdır: `quest`, `state`, `dialogue`, `faction`, `item`, `world_time`, `entity`, `condition`, `morph`, `expression`.

## Tetikleyici blok tipleri (kayıtlı adlar)

`CommonProxy` içindeki kayıt; tip adı NBT `Type` alanına yazılır.

| Tip (kayıt adı) | Sınıf | Not |
|---|---|---|
| `command` | `CommandTriggerBlock` | |
| `sound` | `SoundTriggerBlock` | |
| `event` | `EventTriggerBlock` | |
| `dialogue` | `DialogueTriggerBlock` | |
| `script` | `ScriptTriggerBlock` | Dosya ya da satır içi kod |
| `item` | `ItemTriggerBlock` | |
| `state` | `StateTriggerBlock` | |
| `morph` | `MorphTriggerBlock` | |
| `save_morph` | `SaveMorphTriggerBlock` | `MorphTriggerBlock`'un alt sınıfı; paneli `GuiMorphTriggerBlockPanel` |
| `voice_audio` | `VoiceAudioTriggerBlock` | Mappet ses motoru |

1.3.38 ile **Kişisel script** adımı da geldi: [eşyaya koyma](../../ozel-alan/esyaya-koyma.md).

Her blokta ortak alan: **Sıklık** (`frequency`, `AbstractTriggerBlock`). Her `triggerWithFrequency` çağrısında sayaç artar; `frequency` değerine ulaşınca blok çalışır, sonra sayaç sıfırlanır. `frequency` 1'den küçük olsa bile çalışma aralığı en az 1 kabul edilir (`Math.max(frequency, 1)`). Panelde tamsayı girilir, alt sınır 1'dir.
