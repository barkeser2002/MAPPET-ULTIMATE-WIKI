# Kopya kâğıdı: Tetik adımları

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 1/4 · [sonraki](tetik-adimlari-2.md)

Scriptle tetiğe eklenen adımların alanları ve event kurucunun adımları. Anlatımı: [sunucu ayarını scriptle kur](../rehberler/icerik-kurulumu/sunucu-ayari.md), [event'i scriptle oluştur](../rehberler/icerik-kurulumu/event-olusturma.md).

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde yoktur.

```javascript
function main(c)
{
    var ayar = c.getServer().getSettings();

    ayar.getTrigger("player_login").addEvent({key: "hosgeldin", event: "hosgeldin"});
    ayar.getTrigger("player_death").addState({key: "olum", state: "olum", mode: "add", value: 1, target: "subject"});
}
```

## Adım türleri

**Panelde** sütunu, adımın tetik düzenleyicideki adıdır. Bütün türlerde `key` da zorunludur.

| Metot | `type` | Panelde | Zorunlu | İsteğe bağlı |
| --- | --- | --- | --- | --- |
| `addScript` | `script` | Script | `script` | `function`, `data` |
| `addEvent` | `event` | Olay | `event` | `data` |
| `addDialogue` | `dialogue` | Diyalog | `dialogue` | `data` |
| `addCommand` | `command` | Komut | `command` | yok |
| `addSound` | `sound` | Ses olayı | `sound` | `target` |
| `addVoiceAudio` | `voice_audio` | Ses oynatma | `sound` | `target`, `loop` |
| `addState` | `state` | Durum | `state`, `value` | `mode`, `target` |
| `addItem` | `item` | Eşya | `item` | `count`, `mode`, `ignoreNbt`, `target` |
| `addMorph` | `morph` | Morph | `morph` | `target` |

`add` hepsinin yerine geçer, türü `type` ile alır: `add({type: "command", key: "a", command: "/say a"})`.
