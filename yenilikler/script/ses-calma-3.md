# Script ile ses çalma (playAudio, playStaticAudio)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](ses-calma-2.md) · [sonraki](ses-calma-4.md)

### `playAudio(String audio, double x, double y, double z, double distance, boolean loop)` — `IScriptWorld`

`loop = true` ise ses `stopAudio` çağrılana kadar tekrarlanır. Sonradan menzile giren oyuncular duyar, menzilden çıkanlar duymaz.

```js
var handle = c.getWorld().playAudio("ambient", 100, 64, 200, 32, true);
```

### `playAudio(String audio, double x, double y, double z, double distance, boolean loop, float volume, float pitch)` — `IScriptWorld`

Ses seviyesi (0 ile 1 arası) ve perde (0.5 ile 2 arası) ile çalar.

```js
var handle = c.getWorld().playAudio("hum", 100, 64, 200, 16, true, 0.4, 0.8);
```

### `playAudio(String audio)` / `playAudio(String audio, double distance)` / `playAudio(String audio, double distance, boolean loop)` / `playAudio(String audio, double distance, boolean loop, float volume, float pitch)` — `IScriptEntity`

Varlığa bağlı çalar; ses varlığı takip eder. Tek parametreli sürüm mesafe 48 kullanır. Döngülü ses varlık yok olunca durur. Dönüş: tutamak veya `null`.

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
