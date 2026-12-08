# Script ile ses hazırlama ve hata okuma (loadAudio, isAudioReady, getAudioError)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/6 · [önceki](ses-hazirlama.md) · [sonraki](ses-hazirlama-3.md)

```js
function main(c)
{
    // Boss müziğini oyuncular bölgeye girdiğinde hazırla
    if (!mappet.loadAudio("https://example.com/music/boss_theme.mp3"))
    {
        c.send("Boss müziği yüklenemedi!");
    }
}
```

### `isAudioReady(String audio)` — `IScriptFactory`, uygulama: `ScriptFactory`

- `audio`: `loadAudio`'ya verilen aynı ad.
- Dönüş: `true` ses sunucu önbelleğinde hazırsa (doğrulanmış ve kullanıma hazır); aksi halde `false`.
- Çağrı, adı yeniden çözer ve kaydı canlı tutar; her tick sorulacaksa çözüm kısa süre (2 sn) hafızada tutulur.

```js
function main(c)
{
    var music = "https://example.com/music/boss_theme.mp3";

    if (mappet.isAudioReady(music))
    {
        c.send("Boss müziği hazır!");
    }
    else
    {
        mappet.loadAudio(music);
        c.send("Boss müziği hâlâ hazırlanıyor...");
    }
}
```

### `getAudioError(String audio)` — `IScriptFactory`, uygulama: `ScriptFactory`

- `audio`: `loadAudio`'ya verilen aynı ad.
- Dönüş: `null` ses hazırsa, hazırlanıyorsa veya hiç istenmediyse; aksi halde kısa bir metin (aşağıdaki hata tablosu).
- Hata metni `REASON: ayrıntı` biçimindedir (örn. `HTTP_ERROR: HTTP 403`). Ad çözülemediyse ya da sistem çalışmıyorsa çerçeve metni döner.

```js
function main(c)
{
    var music = "https://example.com/music/boss_theme.mp3";
    var error = mappet.getAudioError(music);

    if (error != null)
    {
        c.send("Boss müziği çalınamıyor: " + error);
    }
}
```

## Hata metinleri tablosu

`getAudioError` ve sunucu günlüğü (`[Mappet-Audio] failed: ...`) bu metinleri üretir.

**Çerçeve metinleri (ses kaydı oluşmadan dönenler)**
