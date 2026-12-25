# Script'ten event, arayüz ve tetik oluşturma

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 7/10 · [önceki](icerik-api-6.md) · [sonraki](icerik-api-8.md)

- `mappet.createUI(c, "tikla")` yazarsan yöneten script o an çalışan script olur.
- Kayıtlı HUD `p.setupHUD(ad)` ile açılır. Alanları: [HUD'u script'le kaydetme](../../rehberler/arayuz/hud-2.md).
- Kayıtlı video [`p.playVideo(ad)`](../../api/IScriptPlayer/playVideo.md) ile oynar. Alanları ve komutları: [ekranda video](../../rehberler/video/ekranda-video.md).

## Sunucu tetikleri

[`getSettings()`](../../api/IMappetServerSettings/index.md) sunucu ayarlarını, [`getTrigger(ad)`](../../api/IMappetServerSettings/getTrigger.md) tek bir tetiği verir. **Sunucu ayarları** paneli tetikleri Türkçe adla gösterir (**Sunucu: yüklendi**); script'te kısa adları yazılır (`server_load`). Kısa adların hepsi [kopya kâğıdında](../../kopya-kagidi/tetikleyiciler.md); [`getTriggers()`](../../api/IMappetServerSettings/getTriggers.md) de listeler.

```javascript
var giris = c.getServer().getSettings().getTrigger("player_login");

giris.addScript({key: "selam", script: "selam", "function": "giris", data: {altin: 10}});
giris.update("selam", {frequency: 3});
giris.remove("selam");
```

- Her adımın bir `key` adı vardır ve zorunludur. Aynı `key` yeniden eklenince eskisinin yerine geçer; kurulum script'i bu yüzden her açılışta çalışabilir.
- [`update`](../../api/IMappetTrigger/update.md) yalnız yazdığın alanları değiştirir.
- [`remove`](../../api/IMappetTrigger/remove.md) bir adımı, [`clear`](../../api/IMappetTrigger/clear.md) o tetikte script'lerin eklediği bütün adımları siler. Ayarların kendi [`clear`](../../api/IMappetServerSettings/clear.md) metodu bunu bütün tetiklerde yapar.
- Panelden eklenen adımların `key` adı yoktur. Script onları [`list`](../../api/IMappetTrigger/list.md) ile görür, değiştiremez ve silemez.
