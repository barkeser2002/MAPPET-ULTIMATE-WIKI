# Yeni sürüm: Ses paneli ve sunucu senkronu

[← Yeni sürüm rehberi](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](ses-paneli.md)

## Deneme adımları

1. Kendi Minecraft klasöründeki `config/mappet/audio_upload/` klasörüne bir .mp3, .ogg ya da .wav koy (Yüklemeler sekmesinde **Klasörü aç** onu açar). Ya da daha kolayı: Yüklemeler sekmesinde **Dosya seç...** düğmesine bas.
2. Dosyayı seç. Kimlik olarak küçük harf, rakam ve `_` kullan (örnek: `kapi_sesi`), sonra **Yükle**'ye bas.
3. Üst karttaki durum satırını izle: önce gönderme yüzdesi, sonra dönüştürme, en sonda `"kapi_sesi" yüklendi. Script'ler artık çalabilir.` yazar. Sunucu dosyayı OGG'ye çevirir. 5 saniyeden kısa sesler oyunculara önceden iner, uzunlar ilk çalındıklarında iner.
4. Sesi **Sunucuda** listesinden seç ve **Dinle** ile kendi istemcinde dinle. Panelden çıkınca önizleme durur; bu bilerek böyle.
5. Sekmeyi kapatıp tekrar aç. Yüklenen ses listede kalmalı. Sonra oyundan çık ve gir: daha önce inen dosyalar yeniden istenmez, bu yüzden senkron çubuğu kısa sürer ya da hiç görünmez.
6. Ayarlara gidip herhangi bir ses ayarını değiştir. Eskiden her ayar kaydında ses sistemi yeniden başlardı; bu sürümde yalnızca değişen sesler yeniden yüklenmeli. Oyunda "sound reload" görüyorsan bunu not al.

## Sunucuda

- Yüklenen dosyalar sunucuda `<dünya>/mappet/audio/incoming/` altında geçici tutulur.
- Her oyuncu aynı anda en fazla 1 yükleme yapabilir; sunucu aynı anda en fazla 4 yükleme alır.

Yüklenen sesi scriptten çalmak: [scriptte ses](script-ses.md).
