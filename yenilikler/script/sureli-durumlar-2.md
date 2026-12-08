# Süreli durumlar (timed states)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](sureli-durumlar.md) · [sonraki](sureli-durumlar-3.md)

## Script API

### `setExpiry(String id, double seconds)` — `IMappetStates`

- `id`: durum kimliği. Olmayan bir durum için de çağrılabilir (kontrol yapılmaz).
- `seconds`: saniye cinsinden süre. `0` veya daha küçük değer süreyi kaldırır. Değer `Math.ceil(seconds * 1000)` ms'ye yuvarlanır.
- Dönüş: yok (`void`).
- Uygulama: `MappetStates.setExpiry` → `States.setExpiry` (`States.java:145`).

### `getExpiry(String id)` — `IMappetStates`

- Dönüş: kalan saniye (`double`). Süre yoksa `0`. Süre dolmuşsa `0`.
- Uygulama: `States.getExpiry` (`States.java:151`).

Nesne: `c.getServer().getStates()` (`IScriptServer.getStates`), `c.getSubject().getStates()` ve `player.getStates()` (`IScriptEntity.getStates`, oyuncular dahil). `IMappetStates` arayüzü bu üç yerde de aynıdır.

```js
function main(c) {
    // 10 dakikalık soğuma
    var states = c.getSubject().getStates();

    if (states.getExpiry("cooldown.reward") > 0) {
        c.getSubject().send("Wait " + Math.ceil(states.getExpiry("cooldown.reward")) + " more seconds.");
        return;
    }

    states.setNumber("cooldown.reward", 1);
    states.setExpiry("cooldown.reward", 600);
}
```

```js
function main(c) {
    // Sunucu genelinde 1 saatlik süreli bayrak
    var states = c.getServer().getStates();

    states.setNumber("event.double_xp", 1);
    states.setExpiry("event.double_xp", 3600);
}
```

Süreyi iptal etmek:

```js
function main(c) {
    var states = c.getSubject().getStates();

    // Süreyi kaldır: durum kalıcı olur
    states.setExpiry("cooldown.reward", 0);

    // Ya da durumu tamamen sil (süre de silinir)
    states.reset("cooldown.reward");
}
```
