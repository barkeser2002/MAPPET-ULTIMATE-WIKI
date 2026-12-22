# Script ile ses çalma (playAudio, playStaticAudio)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/6 · [önceki](ses-calma-3.md) · [sonraki](ses-calma-5.md)

### `stopAudio(String handle)` — `IScriptWorld` ve `IScriptEntity` (`IScriptPlayer`, `IScriptEntity`'den türer)

Tutamağı tanıyorsa durdurur. Dönüş: tutamak bilinen bir çalmaysa `true`.

```js
c.scheduleScript(60, function (c) { c.getWorld().stopAudio(handle); });
```

### `stopAllAudio()` — `IScriptWorld`

Mappet üzerinden başlatılan tüm sesleri durdurur.

```js
c.getWorld().stopAllAudio();
```

### `setAudioVolume(String handle, float volume)` — `IScriptWorld`

Çalan sesin seviyesini hemen değiştirir (devam eden fade iptal edilir). Dönüş: tanınan tutamak ise `true`.

```js
c.getWorld().setAudioVolume(handle, 0.3);
```

### `setAudioPitch(String handle, float pitch)` — `IScriptWorld`

Çalan sesin perdesini hemen değiştirir. Dönüş: tanınan tutamak ise `true`.

```js
c.getWorld().setAudioPitch(handle, 1.25);
```

### `fadeAudio(String handle, float volume, int ticks)` — `IScriptWorld`

Sesi `ticks` tik (20 tik = 1 saniye) içinde `volume` değerine geçirir. Hedef 0 ise fade sonunda ses durur. En uzun fade 1 saat (`AudioPlays.MAX_FADE_TICKS`), daha uzunu kırpılır. Dönüş: tanınan tutamak ise `true`.

```js
// Müziği 3 saniyede kıs, sonra durdur
c.getWorld().fadeAudio(music, 0, 60);
```

### `isVoiceChatAvailable()` — `IScriptWorld` (`@Deprecated`)

Eski scriptler için tutuldu. Her zaman `true` döner. Ses artık ses sohbeti modu gerektirmez; yeni scriptte kullanmayın.

## Ayarlar ve komutlar

Ses çalmanın kendi ayarı yoktur. Dosya boyutu, süre ve izinli adres gibi `audio.*` ayarları [ses hazırlama](ses-hazirlama.md) konusundadır.
