# Script'ten event, arayüz ve tetik oluşturma

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 8/10 · [önceki](icerik-api-7.md) · [sonraki](icerik-api-9.md)

Adım türleri: [`addScript`](../../api/IMappetTrigger/addScript.md), [`addEvent`](../../api/IMappetTrigger/addEvent.md), [`addDialogue`](../../api/IMappetTrigger/addDialogue.md), [`addCommand`](../../api/IMappetTrigger/addCommand.md), [`addSound`](../../api/IMappetTrigger/addSound.md), [`addVoiceAudio`](../../api/IMappetTrigger/addVoiceAudio.md), [`addState`](../../api/IMappetTrigger/addState.md), [`addItem`](../../api/IMappetTrigger/addItem.md), [`addMorph`](../../api/IMappetTrigger/addMorph.md) ve genel [`add`](../../api/IMappetTrigger/add.md). Alanları ve varsayılanları [kopya kâğıdında](../../kopya-kagidi/tetik-adimlari.md).

### Forge olayları

```javascript
c.getServer().getSettings()
    .getForgeTrigger("net.minecraftforge.event.entity.living.LivingEvent.LivingJumpEvent")
    .addScript({key: "zipla", script: "zipla"});
```

- Forge tetikleri yalnız Mappet ayarındaki `enable_forge_triggers` açıksa çalışır. Varsayılanı kapalıdır ve script açamaz; [`areForgeTriggersEnabled()`](../../api/IMappetServerSettings/areForgeTriggersEnabled.md) durumunu söyler. Kapalıyken eklenen adımlar bekler.
- Varlık olaylarında özne olayın varlığıdır: `c.getSubject()`. Olayın kendisi `c.getValue("event")` ile alınır.
- Komut olayı kabul edilmez, çünkü yazılan komut parola taşıyabilir. Yerine `player_command` tetiğini kullan.

Adım adım anlatımı: [sunucu ayarını script'le kur](../../rehberler/icerik-kurulumu/sunucu-ayari.md).
