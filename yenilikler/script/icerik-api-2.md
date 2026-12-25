# Script'ten event, arayüz ve tetik oluşturma

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/10 · [önceki](icerik-api.md) · [sonraki](icerik-api-3.md)

## Nereden başlanır

| Ne yapmak istiyorsun | Nereden | Anlatımı |
| --- | --- | --- |
| Event oluşturmak | [`getEvents()`](../../api/IScriptServer/getEvents.md) ve [`createEventBuilder()`](../../api/IScriptFactory/createEventBuilder.md) | [Event'i script'le oluştur](../../rehberler/icerik-kurulumu/event-olusturma.md) |
| Fonksiyon oluşturmak | [`getFunctions()`](../../api/IScriptServer/getFunctions.md) ve [`createFunctionBuilder()`](../../api/IScriptFactory/createFunctionBuilder.md) | [Fonksiyon kurucu](../../rehberler/icerik-kurulumu/event-olusturma-4.md) |
| Arayüz kaydetmek | [`getUIs()`](../../api/IScriptServer/getUIs.md) ve [`createUI()`](../../api/IScriptFactory/createUI.md) | [Arayüzü kaydet, adıyla aç](../../rehberler/arayuz/kayitli-arayuz.md) |
| HUD kaydetmek | [`getHUDs()`](../../api/IScriptServer/getHUDs.md) | [HUD'u script'le kaydetme](../../rehberler/arayuz/hud-2.md) |
| Diyalog kopyalamak, taşımak, silmek | [`getDialogues()`](../../api/IScriptServer/getDialogues.md) | Aşağıda |
| Video kaydetmek | [`getVideos()`](../../api/IScriptServer/getVideos.md) | [Ekranda video](../../rehberler/video/ekranda-video.md) |
| Sunucu tetiğine adım eklemek | [`getSettings()`](../../api/IScriptServer/getSettings.md) | [Sunucu ayarını script'le kur](../../rehberler/icerik-kurulumu/sunucu-ayari.md) |

Hepsi `c.getServer()` ya da `mappet` üzerindedir.
