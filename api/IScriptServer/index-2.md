# IScriptServer

[← Mappet API](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](index.md) · [sonraki](index-3.md)

## Yeni sürüm: kayıtlı içerikler

- [`getEvents`](getEvents.md): Kayıtlı eventleri yöneten nesneyi döndürür
- [`getFunctions`](getFunctions.md): Paneldeki görsel fonksiyonları yöneten nesneyi döndürür
- [`getUIs`](getUIs.md): Kayıtlı arayüzleri yöneten nesneyi döndürür
- [`getHUDs`](getHUDs.md): Kayıtlı HUD sahnelerini yöneten nesneyi döndürür
- [`getDialogues`](getDialogues.md): Kayıtlı diyalogları yöneten nesneyi döndürür
- [`getVideos`](getVideos.md): Paneldeki Videolar sekmesinin kayıtlarını yöneten nesneyi döndürür
- [`createEventFolder`](createEventFolder.md): Event klasörü oluşturur; zaten varsa `false` döner
- [`createEvent`](createEvent.md): Yeni event oluşturur

## Yeni sürüm: sunucu ayarları ve tetikler

- [`getSettings`](getSettings.md): Sunucu ve Forge tetiklerini yöneten nesneyi döndürür
- [`addServerSetting`](addServerSetting.md): Sunucu tetiğine tek adım ekler
- [`addForgeSetting`](addForgeSetting.md): Forge olayına tek adım ekler

## Yeni sürüm: Mappet boyutları

- [`hasMappetDimension`](hasMappetDimension.md): Bu kimlikte bir Mappet boyutu tanımlı mı, söyler
- [`getMappetDimensionIds`](getMappetDimensionIds.md): Tanımlı bütün Mappet boyutlarının kimliklerini alfabetik sırayla listeler
- [`initializeDimension`](initializeDimension.md): Mappet boyutunu oyuncu göndermeden önce yükler; hazırsa `true` döner
