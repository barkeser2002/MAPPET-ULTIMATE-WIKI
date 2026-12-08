# Script ile ses çalma (playAudio, playStaticAudio)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](ses-calma.md) · [sonraki](ses-calma-3.md)

## Script API

### `playAudio(String audio, double x, double y, double z)` — `IScriptWorld`

Sabit noktadan çalar. Varsayılan mesafe 48 blok, döngü yok, ses seviyesi 1, perde 1. Dönüş: tutamak veya `null`.

```js
var pos = c.getSubject().getPosition();
var handle = c.getWorld().playAudio("welcome", pos.x, pos.y, pos.z);
```

### `playAudio(String audio, double x, double y, double z, double distance)` — `IScriptWorld`

Aynı, ama en uzun duyulma mesafesi (blok) verilir. `distance` 0, negatif ya da NaN ise 48 kullanılır; üst sınır 100000.

```js
c.getWorld().playAudio("https://example.com/ambient.ogg", pos.x, pos.y, pos.z, 32);
```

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
