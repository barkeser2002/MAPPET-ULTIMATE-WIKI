# Script ile ses çalma (playAudio, playStaticAudio)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](ses-calma-2.md) · [sonraki](ses-calma-4.md)

```js
var npc = c.getSubject();
var handle = npc.playAudio("villager_hello");
c.getSubject().playAudio("roar", 48, false, 1, 0.7);
```

### `playStaticAudio(String audio)` / `playStaticAudio(String audio, boolean loop)` / `playStaticAudio(String audio, boolean loop, float volume, float pitch)` — `IScriptPlayer`

Yalnız bu oyuncuya, mesafe olmadan çalar (duyuru, arayüz sesi, müzik). Oyuncu çevrimdışı olursa ses durur. Dönüş: tutamak veya `null`.

```js
var player = c.getSubject();
var handle = player.playStaticAudio("welcome");
var music = c.getSubject().playStaticAudio("lobby_music", true, 0.5, 1);
```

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
