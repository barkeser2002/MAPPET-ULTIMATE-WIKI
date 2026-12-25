# IMappetServerSettings

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Sunucu ayarlarındaki tetikler (tetikleyiciler) ve Forge tetikleri. Adım eklemek için önce buradan tetiği ([IMappetTrigger](../IMappetTrigger/index.md)) al.

- Eklenen her adımın bir `key` adı vardır; aynı `key` yeniden eklenince eskisi güncellenir. Kurulum scripti her açılışta çalışabilir
- Panelden eklenen adımlara script dokunamaz
- Yalnızca sunucunun ana iş parçacığında çalışır

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu sınıf yoktur.

- Nasıl alınır: `c.getServer().getSettings()`
- [Tam örnek](_giris.md)
- Ayrıca bak: [Yeni sürüm: içerik API'si](../../yenilikler/script/icerik-api.md) · [Rehber: sunucu ayarı](../../rehberler/icerik-kurulumu/sunucu-ayari.md) · [Kopya kâğıdı: tetikleyiciler](../../kopya-kagidi/tetikleyiciler.md)

## Sunucu tetikleri

- [`getTriggers`](getTriggers.md): Sunucu tetiklerinin adlarını paneldeki sırayla döndürür: `player_login`, `block_break` gibi. 30 tetik vardır
- [`hasTrigger`](hasTrigger.md): Bu adda bir sunucu tetiği var mı, söyler
- [`getTrigger`](getTrigger.md): Bir sunucu tetiğini döndürür

## Forge tetikleri

- [`getForgeTrigger`](getForgeTrigger.md): Bir Forge olayının tetiğini döndürür
- [`getForgeTriggers`](getForgeTriggers.md): Tetiği olan Forge olaylarının sınıf adlarını döndürür
- [`areForgeTriggersEnabled`](areForgeTriggersEnabled.md): Forge tetikleri açık mı, söyler

## Temizlik

- [`clear`](clear.md): Scriptlerin **bütün** sunucu ve Forge tetiklerine eklediği adımları siler; kaç adım silindiğini döndürür
